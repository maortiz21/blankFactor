Feature: BlankFactor challenge

    Scenario: Verify AI & Machine learning
        Given User opens BlankFactor website
         When User navigates to "Industries" menu item
          And User opens "Retirement and Wealth" section
         When User hover over "AI & Machine learning" tile
          And User copies the text displayed
          And User clicks the "Let's get started" link
         Then The URL should be "https://blankfactor.com/contact/"
          And The title page should be "Contact | Blankfactor"
