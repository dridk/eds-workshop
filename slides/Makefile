PDF ?= workshop-eds-2026.centrale.pdf
SLIDEV := ./node_modules/.bin/slidev

.PHONY: install run pdf

install:
	npm install

run:
	npm run dev

pdf:
	$(SLIDEV) export --output $(PDF) --timeout 120000
