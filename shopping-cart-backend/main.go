package main

import (
	"log"
	"time"

	"shopping-cart-backend/handlers"
	"shopping-cart-backend/middleware"
	"shopping-cart-backend/models"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

// == Function to seed demo items == //
func seedItems(db *gorm.DB) {
	items := []models.Item{
		{Name: "Apple iPhone 13", Price: 799.99},
		{Name: "Samsung Galaxy S22", Price: 699.49},
		{Name: "Google Pixel 6", Price: 599.00},
	}
	for _, item := range items {
		var existing models.Item
		if err := db.Where("name = ?", item.Name).First(&existing).Error; err != nil {
			if err == gorm.ErrRecordNotFound {
				if err := db.Create(&item).Error; err == nil {
					log.Printf("Seeded item: %s", item.Name)
				}
			}
		}
	}
}

func main() {
	// Connect to SQLite DB
	db, err := gorm.Open(sqlite.Open("test.db"), &gorm.Config{})
	if err != nil {
		log.Panicf("Failed to connect to DB: %v", err)
	}

	// Auto-migrate all models
	if err := db.AutoMigrate(
		&models.User{},
		&models.Item{},
		&models.Cart{},
		&models.CartItem{},
		&models.Order{},
	); err != nil {
		log.Panicf("Failed auto-migrate: %v", err)
	}

	// Seed demo items
	seedItems(db)

	// Set up Gin router **with CORS middleware**
	r := gin.Default()

	// == CORS: Allow React frontend requests ==
	// For security, in production, set AllowOrigins to frontend URL (not *)
	corsConfig := cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"POST", "GET", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}
	r.Use(cors.New(corsConfig))

	// For local dev, you can use r.Use(cors.Default()) instead (allows all)

	// == Public routes ==
	r.POST("/users", handlers.Signup(db))
	r.POST("/users/login", handlers.Login(db))
	r.GET("/users", handlers.ListUsers(db))
	r.POST("/items", handlers.AddItem(db))
	r.GET("/items", handlers.ListItems(db))

	// == Protected routes (require JWT) ==
	auth := r.Group("/", middleware.AuthMiddleware(db))
	auth.POST("/carts", handlers.AddToCart(db))
	auth.GET("/carts", handlers.ListCarts(db))
	auth.POST("/orders", handlers.PlaceOrder(db))
	auth.GET("/orders", handlers.ListOrders(db))

	log.Println("Server running at http://localhost:8080 ...")
	if err := r.Run(":8080"); err != nil {
		log.Panicf("Failed to start server: %v", err)
	}
}
