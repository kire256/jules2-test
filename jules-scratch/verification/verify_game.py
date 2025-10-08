from playwright.sync_api import sync_playwright, expect

def run_verification(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    try:
        # Navigate to the game
        page.goto("http://localhost:8000")

        # Wait for the initial text to appear
        expect(page.locator("#output")).to_contain_text("Cosmic Love Triangle")

        # Define the input element
        input_field = page.locator("#input")

        # Helper function to send command
        def send_command(command):
            input_field.fill(command)
            input_field.press("Enter")

        # --- Gameplay sequence using aliases ---
        send_command("l") # Look
        send_command("go north") # To engine room
        send_command("get wrench") # get instead of take
        send_command("x manual") # x instead of examine
        send_command("take manual") # take still works
        send_command("i") # inventory
        send_command("go south") # To bridge
        send_command("go south") # To living quarters
        send_command("use chess set") # Interact with Eva
        send_command("go north") # Back to bridge
        send_command("go east") # To cargo bay, meet Zorp
        send_command("talk zorp") # Interact with Zorp

        # Assert that the final interaction text is visible
        expect(page.locator("#output")).to_contain_text("Your relationship with Zorp has... changed.")

        # Take a screenshot of the final state
        page.screenshot(path="jules-scratch/verification/verification.png")

    finally:
        browser.close()

with sync_playwright() as playwright:
    run_verification(playwright)