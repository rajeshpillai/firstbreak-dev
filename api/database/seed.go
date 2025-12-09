package database

import (
	"log"

	"github.com/firstbreak/api/models"
)

func SeedData() {
	// Check if data already exists
	var count int64
	DB.Model(&models.Company{}).Count(&count)
	if count > 0 {
		log.Println("Database already seeded, skipping...")
		return
	}

	log.Println("Seeding database...")

	// Create Companies
	companies := []models.Company{
		{
			Name:        "TechCorp Inc",
			Description: "Leading software development company specializing in cloud solutions",
			Website:     "https://techcorp.example.com",
		},
		{
			Name:        "StartupHub",
			Description: "Fast-growing startup building the future of remote work",
			Website:     "https://startuphub.example.com",
		},
		{
			Name:        "DataSystems Ltd",
			Description: "Enterprise data analytics and AI solutions provider",
			Website:     "https://datasystems.example.com",
		},
	}

	for _, company := range companies {
		if err := DB.Create(&company).Error; err != nil {
			log.Printf("Error seeding company: %v", err)
		}
	}

	// Create Jobs
	jobs := []models.Job{
		{
			Title:       "Junior Frontend Developer",
			Description: "We're looking for a passionate junior developer to join our frontend team. You'll work with React, TypeScript, and modern web technologies.",
			CompanyID:   1,
			Location:    "Remote",
			Type:        "Full-time",
			Salary:      "$60,000 - $80,000",
		},
		{
			Title:       "Backend Engineer (Go)",
			Description: "Join our backend team to build scalable microservices using Go, Docker, and Kubernetes. Perfect for someone with 1-2 years of experience.",
			CompanyID:   1,
			Location:    "San Francisco, CA",
			Type:        "Full-time",
			Salary:      "$80,000 - $100,000",
		},
		{
			Title:       "Full Stack Developer",
			Description: "Work on both frontend and backend of our SaaS platform. Experience with Node.js and React required.",
			CompanyID:   2,
			Location:    "Remote",
			Type:        "Full-time",
			Salary:      "$70,000 - $90,000",
		},
		{
			Title:       "DevOps Engineer",
			Description: "Help us build and maintain our cloud infrastructure. Experience with AWS, CI/CD, and infrastructure as code is a plus.",
			CompanyID:   2,
			Location:    "Austin, TX",
			Type:        "Full-time",
			Salary:      "$75,000 - $95,000",
		},
		{
			Title:       "Data Engineer",
			Description: "Build data pipelines and work with big data technologies. Experience with Python, SQL, and ETL processes required.",
			CompanyID:   3,
			Location:    "New York, NY",
			Type:        "Full-time",
			Salary:      "$85,000 - $110,000",
		},
		{
			Title:       "Junior ML Engineer",
			Description: "Entry-level position for someone passionate about machine learning. You'll work with our senior team on real-world ML projects.",
			CompanyID:   3,
			Location:    "Remote",
			Type:        "Full-time",
			Salary:      "$65,000 - $85,000",
		},
	}

	for _, job := range jobs {
		if err := DB.Create(&job).Error; err != nil {
			log.Printf("Error seeding job: %v", err)
		}
	}

	log.Println("Database seeded successfully!")
}
