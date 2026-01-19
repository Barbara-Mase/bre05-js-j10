class User {
    firstName;
    lastName;
    frenchGrades;
    mathGrades;
    
    constructor(firstName, lastName, frenchGrades, mathGrades) 
    {
        this.firstName = firstName;
        this.lastName = lastName; 
        this.frenchGrades = frenchGrades;
        this.mathGrades = mathGrades;
    }
    
    getAverage() 
    {

        let sum = 0;
        
        for(let frenchGrade of this.frenchGrades) {
            sum += frenchGrade;
        }
        
        for (let mathGrade of this.mathGrades) {
            sum += mathGrade
        }

        let nbGrades = this.frenchGrades.length + this.mathGrades.length;
        return sum / nbGrades;
    }
}

let mari = new User('Mari', 'Doucet', [11, 17], [9, 7]);
console.log(mari.getAverage());




    //     let sumFrench = 0; 
    //     let nbFrenchGrades = 0;
        
    //     for (let frenchGrade of this.frenchGrades) {
    //         sumFrench = sumFrench + frenchGrade;
    //         nbFrenchGrades = nbFrenchGrades + 1;
    //     }
        
    //     let sumMath = 0; 
    //     let nbMathGrades = 0;
        
    //     for (let mathGrade of this.mathGrades) {
    //         sumMath = sumMath + mathGrade
    //         nbMathGrades = nbMathGrades + 1;
    //     }
        
    //     let nbGradesTotal = nbFrenchGrades + nbMathGrades;
    //     let sumTotal = sumMath + sumFrench;
    //     return sumTotal / nbGradesTotal
    // }