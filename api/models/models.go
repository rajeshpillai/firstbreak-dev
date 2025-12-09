package models

import (
	"gorm.io/gorm"
)

// User represents a candidate or an admin
type User struct {
	gorm.Model
	Email    string `gorm:"uniqueIndex;not null"`
	Password string `gorm:"not null"`            // Hashed
	Role     string `gorm:"default:'candidate'"` // candidate, company_admin, super_admin
	Name     string
	Bio      string

	// Relationships
	Applications []Application `gorm:"foreignKey:UserID"`
}

// Company represents a company profile
type Company struct {
	gorm.Model
	Name        string `gorm:"not null"`
	Description string
	Website     string
	LogoURL     string

	// Relationships
	Jobs   []Job  `gorm:"foreignKey:CompanyID"`
	Admins []User `gorm:"many2many:company_admins;"`
}

// Job represents a job listing
type Job struct {
	gorm.Model
	Title       string `gorm:"not null"`
	Description string
	CompanyID   uint
	Company     Company `gorm:"foreignKey:CompanyID"`
	Location    string
	Type        string // Full-time, Internship, etc.
	Salary      string
	Status      string `gorm:"default:'open'"` // open, closed

	// Relationships
	Applications []Application `gorm:"foreignKey:JobID"`
}

// Application represents a user applying to a job
type Application struct {
	gorm.Model
	UserID      uint
	User        User
	JobID       uint
	Job         Job
	Status      string `gorm:"default:'pending'"` // pending, reviewed, rejected, accepted
	CoverLetter string
}
