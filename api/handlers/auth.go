package handlers

import (
	"time"

	"github.com/firstbreak/api/models"
	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
)

// Secret key for JWT signing (Hardcoded for MVP/Demo)
var jwtSecret = []byte("super-secret-key-for-mvp")

func Login(c *fiber.Ctx) error {
	type LoginRequest struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	var req LoginRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid request"})
	}

	var user models.User
	var role string

	// Demo Mode Logic
	if req.Email == "user@demo.test" { // Password check skipped for demo
		role = "candidate"
		user = models.User{
			Email: req.Email,
			Role:  role,
			Name:  "Demo Candidate",
		}
		user.ID = 1 // Mock ID
	} else if req.Email == "admin@demo.test" {
		role = "company_admin"
		user = models.User{
			Email: req.Email,
			Role:  role,
			Name:  "Demo Admin",
		}
		user.ID = 2 // Mock ID
	} else {
		// Real DB check would go here
		return c.Status(401).JSON(fiber.Map{"error": "Invalid credentials. Use demo accounts."})
	}

	// Create JWT Token
	token := jwt.New(jwt.SigningMethodHS256)
	claims := token.Claims.(jwt.MapClaims)
	claims["user_id"] = user.ID
	claims["email"] = user.Email
	claims["role"] = user.Role
	claims["exp"] = time.Now().Add(time.Hour * 72).Unix()

	t, err := token.SignedString(jwtSecret)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "Could not generate token"})
	}

	return c.JSON(fiber.Map{
		"token": t,
		"user": fiber.Map{
			"id":    user.ID,
			"email": user.Email,
			"role":  user.Role,
			"name":  user.Name,
		},
	})
}
