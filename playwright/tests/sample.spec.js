import{test,except} from '@playwright/test'

test("login for facebook",async({page})=>{
    await page.goto("https://www.facebook.com/")
})