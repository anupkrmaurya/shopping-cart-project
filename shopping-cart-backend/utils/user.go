package utils

import (
	"shopping-cart-backend/models"

	"github.com/gin-gonic/gin"
)

func GetUserFromContext(c *gin.Context) *models.User {
	user, exists := c.Get("user")
	if !exists {
		return nil
	}
	return user.(*models.User)
}
