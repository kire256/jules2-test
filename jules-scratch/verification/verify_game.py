from playwright.sync_api import sync_playwright, expect

def run_verification(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    try:
        # Navigate to the game
        page.goto("http://localhost:8000")

        # Define elements
        output_panel = page.locator("#output")
        input_field = page.locator("#input")
        image_panel = page.locator("#game-image")

        # Initial checks
        expect(output_panel).to_contain_text("Cosmic Love Triangle")
        expect(image_panel).to_be_visible()
        expect(image_panel).to_have_attribute("src", "https://placehold.co/400x400/000000/00FF00/png?text=Captain+Eva")

        # Helper function to send command
        def send_command(command):
            input_field.fill(command)
            input_field.press("Enter")

        # --- Gameplay sequence ---
        send_command("go north") # To engine room
        expect(image_panel).to_have_attribute("src", "https://placehold.co/400x400/000000/00FF00/png?text=Engine+Room")

        send_command("go south") # To bridge
        expect(image_panel).to_have_attribute("src", "https://placehold.co/400x400/000000/00FF00/png?text=Captain+Eva")

        send_command("go east") # To cargo bay, meet Zorp
        expect(image_panel).to_have_attribute("src", "https://placehold.co/400x400/000000/00FF00/png?text=Zorp\\nthe+Pirate")

        send_command("talk zorp") # Interact with Zorp
        expect(output_panel).to_contain_text("Your relationship with Zorp has... changed.")
        # Add assertion to check image AFTER talking to Zorp
        expect(image_panel).to_have_attribute("src", "https://placehold.co/400x400/000000/00FF00/png?text=Zorp\\nthe+Pirate")

        # Take a screenshot of the final state
        page.screenshot(path="jules-scratch/verification/verification-final.png")

    finally:
        browser.close()

with sync_playwright() as playwright:
    run_verification(playwright)