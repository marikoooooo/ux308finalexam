import { handleInput, clearInput } from '../src/Order.js';

describe("Tests all stages of an order", function () {
    beforeEach(function () {
        clearInput();
    });
    it("test hello", function () {
        const aResults = handleInput("hello");
        expect(aResults[0]).toBe("Welcome to Petal & Polish 💅");
    });
    it("test yes", function () {
        handleInput("hello");
        handleInput("Gel Manicure");
        const aResults = handleInput("yes");
        expect(aResults[0]).toBe("Lovely! We'll have a cuticle oil ready for you at checkout. 🌿");
    });
    it("test no", function () {
        handleInput("hello");
        handleInput("Pedicure");
        const aResults = handleInput("no");
        expect(aResults[0]).toBe("No problem at all!");
    });
});