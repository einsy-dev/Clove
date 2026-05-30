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
		Width:          600,
		Height:         350,
		AlwaysOnTop:    true,
		// EnableFileDrop: true,
		// HideOnFocusLost: true,
		// Frameless: true,
		DisableResize: true,
		BackgroundType: application.BackgroundTypeTranslucent,
		BackgroundColour: application.NewRGBA(20, 20, 20, 120),
	})
	err := app.Run()
	if err != nil {
		log.Fatal(err)
	}
}
