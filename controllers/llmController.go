package controllers

import (
    "bufio"
    "bytes"
    "encoding/json"
    "net/http"
    "strings"

    "github.com/gin-gonic/gin"
)

type ChatRequest struct {
    Model  string `json:"model"`
    Prompt string `json:"prompt"`
}

type ChatResponse struct {
    Response string `json:"response"`
}

type OllamaResponse struct {
    Response string `json:"response"`
    Model    string `json:"model"`
    Done     bool   `json:"done"`
}

// HandleChat processes chat requests to Ollama
func HandleChat(c *gin.Context) {
    var chatReq ChatRequest
    if err := c.ShouldBindJSON(&chatReq); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    // Prepare request to Ollama
    ollamaReq := map[string]interface{}{
        "model":  chatReq.Model,
        "prompt": chatReq.Prompt,
    }

    jsonData, err := json.Marshal(ollamaReq)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to prepare request"})
        return
    }

    // Send request to Ollama
    resp, err := http.Post("http://localhost:11434/api/generate", "application/json", bytes.NewBuffer(jsonData))
    if err != nil {
        c.JSON(http.StatusServiceUnavailable, gin.H{"error": "Failed to connect to Ollama: " + err.Error()})
        return
    }
    defer resp.Body.Close()

    // Read the streaming response
    var fullResponse strings.Builder
    scanner := bufio.NewScanner(resp.Body)
    for scanner.Scan() {
        var streamResp OllamaResponse
        if err := json.Unmarshal(scanner.Bytes(), &streamResp); err != nil {
            continue
        }
        fullResponse.WriteString(streamResp.Response)
    }

    if err := scanner.Err(); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Error reading stream: " + err.Error()})
        return
    }

    c.JSON(http.StatusOK, ChatResponse{
        Response: fullResponse.String(),
    })
}

// GetAvailableModels returns list of available models from Ollama
func GetAvailableModels(c *gin.Context) {
    resp, err := http.Get("http://localhost:11434/api/tags")
    if err != nil {
        c.JSON(http.StatusServiceUnavailable, gin.H{"error": "Failed to connect to Ollama"})
        return
    }
    defer resp.Body.Close()

    var result interface{}
    if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to parse Ollama response"})
        return
    }

    c.JSON(http.StatusOK, result)
}
