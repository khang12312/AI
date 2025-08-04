package routes

import (
    "go-task-api/controllers"

    "github.com/gin-gonic/gin"
)

// SetupRoutes configures all the API routes
func SetupRoutes(router *gin.Engine) {
    // Task Management Routes
    tasks := router.Group("/tasks")
    {
        tasks.POST("", controllers.CreateTask)
        tasks.GET("", controllers.GetAllTasks)
        tasks.PUT("/:id", controllers.UpdateTask)
        tasks.DELETE("/:id", controllers.DeleteTask)
    }

    // LLM Routes
    llm := router.Group("/llm")
    {
        llm.POST("/chat", controllers.HandleChat)
        llm.GET("/models", controllers.GetAvailableModels)
    }
}
