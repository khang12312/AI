package main

import (
    "log"
    "go-task-api/routes"
    "github.com/gin-gonic/gin"
)

func main() {
    // Create a new Gin router
    router := gin.Default()

    // Setup CORS middleware if needed
    router.Use(func(c *gin.Context) {
        c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
        c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
        c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type")
        
        if c.Request.Method == "OPTIONS" {
            c.AbortWithStatus(204)
            return
        }
        
        c.Next()
    })

    // Setup routes
    routes.SetupRoutes(router)

    // Start the server
    log.Println("Server starting on http://localhost:8080")
    if err := router.Run(":8080"); err != nil {
        log.Fatal("Failed to start server: ", err)
    }
}
