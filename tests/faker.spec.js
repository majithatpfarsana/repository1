import{test,expect} from "@playwright/test"
import{faker} from "@faker-js/faker"
test('generate random user data',async({page})=>{
    const name=faker.person.fullName()
    const email=faker.internet.email()
    const city=faker.location.city()
    console.log('name',name)
    console.log('email',email)
    console.log('city',city)

    await expect(name).toBeTruthy()
    await expect(email).toContain('@')
})