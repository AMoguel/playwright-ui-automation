import { expect, Locator, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/auth/reset-password')
})



test.describe('Reset password flow', () => {
    let resetPasswordForm: Locator
    let newPasswordField: Locator
    let confirmPassword: Locator
    let confirmPasswordButton: Locator


    test.beforeEach(async ({ page }) => {
        resetPasswordForm = page.locator('nb-reset-password-page')
        newPasswordField = resetPasswordForm.locator('#input-password')
        confirmPassword = resetPasswordForm.locator('#input-re-password')
        confirmPasswordButton = page.getByRole('button', { name: ' Change password ' })
    })

    test('reset password flow', async ({ page }) => {


        //asserting button is disable until both fields are filled
        await expect(confirmPasswordButton).toBeDisabled()
        await newPasswordField.fill('Password')

        //asserting both fields need to be filled
        await expect(confirmPasswordButton).toBeDisabled()

        await confirmPassword.fill('Password')

        //Asserting that button is active after both fields are filled
        await expect(confirmPasswordButton).toBeEnabled()


        await confirmPasswordButton.click()

    })


    test('Reset password validation errors', async ({ page }) => {


        //Asserting validation error when leaving field empty
        await newPasswordField.click()
        await newPasswordField.blur()
        await expect(resetPasswordForm.getByText(' Password is required! '))


        //asserting validation error when password requirements not met
        await newPasswordField.fill('asd')
        await expect(resetPasswordForm.getByText(' Password should contains from 4 to 50 characters '))


        //asserting confirm password error validation when leaving field empty 
        await confirmPassword.click()
        await confirmPassword.blur()
        await expect(confirmPassword.getByText(' Password confirmation is required! '))


        //asserting confirm password field error validation when incorrect password is entered 
        await newPasswordField.fill('Password')
        await confirmPassword.fill('Password1')
        await expect(confirmPassword.getByText(' Password does not match the confirm password. '))
    })



})