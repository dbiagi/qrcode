.PHONY: setup
setup:
	git config core.hooksPath .githooks
	chmod +x .githooks/*
	@echo "Git hooks installed from .githooks"
