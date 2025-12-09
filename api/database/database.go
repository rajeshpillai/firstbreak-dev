package database

import (
	"log"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

var DB *gorm.DB

func Connect() {
	var err error
	// Use SQLite for MVP
	DB, err = gorm.Open(sqlite.Open("firstbreak.db"), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})

	if err != nil {
		log.Fatal("Failed to connect to database: \n", err)
	}

	log.Println("Database connected successfully")
}
