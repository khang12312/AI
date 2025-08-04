package controllers

import (
    "github.com/gin-gonic/gin"
    "go-task-api/models"
    "net/http"
    "strconv"
)

var tasks = make(map[uint]*models.Task)
var lastID uint = 0

// CreateTask handles the creation of a new task
func CreateTask(c *gin.Context) {
    var task models.Task
    if err := c.ShouldBindJSON(&task); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    lastID++
    task.ID = lastID
    tasks[task.ID] = &task

    c.JSON(http.StatusCreated, task)
}

// GetAllTasks returns all tasks
func GetAllTasks(c *gin.Context) {
    taskList := make([]models.Task, 0, len(tasks))
    for _, task := range tasks {
        taskList = append(taskList, *task)
    }
    c.JSON(http.StatusOK, taskList)
}

// UpdateTask updates an existing task
func UpdateTask(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    _, exists := tasks[uint(id)]
    if !exists {
        c.JSON(http.StatusNotFound, gin.H{"error": "Task not found"})
        return
    }

    var updatedTask models.Task
    if err := c.ShouldBindJSON(&updatedTask); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    updatedTask.ID = uint(id)
    tasks[uint(id)] = &updatedTask

    c.JSON(http.StatusOK, updatedTask)
}

// DeleteTask removes a task
func DeleteTask(c *gin.Context) {
    id, err := strconv.ParseUint(c.Param("id"), 10, 32)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    if _, exists := tasks[uint(id)]; !exists {
        c.JSON(http.StatusNotFound, gin.H{"error": "Task not found"})
        return
    }

    delete(tasks, uint(id))
    c.JSON(http.StatusOK, gin.H{"message": "Task deleted successfully"})
}
