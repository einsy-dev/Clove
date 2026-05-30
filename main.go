package main

import (
	"embed"
	_ "embed"
	"log"

	"github.com/wailsapp/wails/v3/pkg/application"
)

//go:embed all:frontend/dist
var assets embed.FS

func init() {
	application.RegisterEvent[string]("time")
}

func main() {
	app := application.New(application.Options{
		Name:        "Clove",
		Description: "Description",
		Services: []application.Service{
			application.NewService(&GreetService{}),
		},
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Mac: application.MacOptions{
			ApplicationShouldTerminateAfterLastWindowClosed: true,
		},
	})
	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:          "Clove",
		X:              1000,
		Y:              500,
		Width:          350,
		MinWidth:       350,
		MaxWidth:       700,
		Height:         500,
		MinHeight:      500,
		MaxHeight:      800,
		AlwaysOnTop:    true,
		EnableFileDrop: true,
	})
	err := app.Run()
	if err != nil {
		log.Fatal(err)
	}
}
