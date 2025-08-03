package utils

import (
	"time"

	"github.com/dgrijalva/jwt-go"
)

var JwtKey = []byte("your_secret_key")

func GenerateJWT(username string) (string, error) {
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"username": username,
		"exp":      time.Now().Add(24 * time.Hour).Unix(),
	})
	return token.SignedString(JwtKey)
}
