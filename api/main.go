package main

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"

	"github.com/firstbreak/api/database"
	"github.com/firstbreak/api/models"
	"github.com/firstbreak/api/routes"
)

func main() {
	// Initialize Fiber app
	app := fiber.New()

	// Middleware
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:3001, http://localhost:3000",
		AllowHeaders: "Origin, Content-Type, Accept",
	}))

	// Database Connection
	database.Connect()

	// Auto Migration
	database.DB.AutoMigrate(&models.User{}, &models.Company{}, &models.Job{}, &models.Application{})

	// Seed Database
	database.SeedData()

	// Setup Routes
	routes.Setup(app)

	// Root Route (Friendly Check)
	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendString("Firstbreak API is running on port 3001.\nFrontend is available at http://localhost:3000")
	})

	// Start Server
	log.Println("Server running on port 3001")
	log.Fatal(app.Listen(":3001"))
}
