const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/mortgage');

describe('Mortgage Calculator', () => {
    let mortgage = null;

    beforeEach(() => {
        mortgage = new Mortgage();
    });

    it('should be a function', () => {
        expect(Mortgage).to.be.a('function');
    });

    it('should have a monthlyPayment function', () => {
        expect(mortgage.monthlyPayment).to.exist;
    });

    it('should return a value', () => {
        expect(mortgage.monthlyPayment()).to.be.a('string');
    });

    it('should calculate the monthly payment correctly', () => {
        mortgage = new Mortgage(200000, 5, 30, 12);
        expect(mortgage.monthlyPayment()).to.equal('1073.64');
    });
});