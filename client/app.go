package main

import (
	"context"
	"dispatcher/rpc/account"
	"fmt"

	"google.golang.org/grpc"

	"google.golang.org/grpc/credentials/insecure"
)

// App struct
type App struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) Login(user, password string) (string, error) {
	login := &account.LoginRequest{
		Username: user,
		Password: password,
	}

	conn, err := grpc.NewClient(
		"localhost:5000",
		grpc.WithTransportCredentials(insecure.NewCredentials()),
	)
	if err != nil {
		return "", err
	}
	defer conn.Close()

	c := account.NewAccountsClient(conn)

	res, err := c.Login(a.ctx, login)
	if err != nil {
		return "", err
	}
	return res.UserData.Username, nil
}
