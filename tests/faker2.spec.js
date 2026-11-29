import{test,expect} from "@playwright/test"
import { faker, Faker } from "@faker-js/faker"
test('testing in a website',async({page})=>{
    const name=faker.person.fullName()
    const email=faker.internet.email()
    const currentaddress=faker.location.streetAddress() 
    const permanantaddress=faker.location.streetAddress()
    console.log(name)
    console.log(email)
    console.log(currentaddress)
    console.log(permanantaddress)
    await page.goto('https://demoqa.com/text-box')
    await page.getByPlaceholder('Full Name').fill(name)
    await page.getByPlaceholder('name@example.com').fill(email)
    await page.getByPlaceholder('Current Address').fill(currentaddress)
    await page.fill('#permanentAddress',permanantaddress)

    //submit(scroll first because ads can overlap)
    await page.locator('#submit').scrollIntoViewIfNeeded()
    await page.locator('#submit').click();
    const output=page.locator('#output')
    await expect(output.locator('#name')).toContainText(name)
    await expect(output.locator('#email')).toContainText(email)
    await expect(output.locator('#currentAddress')).toContainText(currentaddress)
    await expect(output.locator('#permanentAddress')).toContainText(permanantaddress)
})