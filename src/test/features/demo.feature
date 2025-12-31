# Feature: DemoQA Practice Form
# @dataFile:helper/util/test-data/demoQAData.csv
# Scenario: Working on DemoQa Practice Form
#     Given User is on the DemoQA Practice Form page
#     When User enter "${first_name}" into the First Name fields
#     And User enter "${last_name}" into the Last Name field
#     And User enter "${Email}" into the Email field
#     And User select "${Gender}" as the Gender
#     And User enter "${Mobile}" into the Mobile Number field
#     And User select "${dob_day}" "<dob_month>" "<dob_year>" in the Date of Birth field
#     And User enter "${subjects}" into the Subjects field
#     And User select hobbies "${hobbies}"
#     And User upload "${picture}" in the Picture field
#     And User enter "${address}" into the Address field
#     And User select "${state}" as State
#     And UserI select "${city}" as City
#     And User click the Submit button
#     Then the form should show a submission confirmation modal
