class Student {
    firstName;
    lastName;
    mathGrades;
    frenchGrades;
    englishGrades;
    
    constructor(firstName, lastName, mathGrades, frenchGrades, englishGrades) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.mathGrades = mathGrades;
        this.frenchGrades = frenchGrades;
        this.englishGrades = englishGrades;
    }
    
   getAverageMath() {
        let sum = 0;
        
        for(let mathGrade of this.mathGrades) {
            sum += mathGrade;
        }
        
        let averageMath = sum / this.mathGrades.length;
        return averageMath;
        
   }
    
   getAverageFrench() {
        let sum = 0;
        
        for(let frenchGrade of this.frenchGrades) {
            sum += frenchGrade;
        }
        
        let averageFrench = sum / this.frenchGrades.length;
        return averageFrench;
   }
    
    getAverageEnglish() {
       
        let sum = 0;
       
        for(let englishGrade of this.englishGrades) {
            sum += englishGrade;
        }
        
        let averageEnglish = sum / this.englishGrades.length;
        return averageEnglish;
        
    }
    
    getTotalAverage() 

    {
        let avrgMath = this.getAverageMath();
        let avrgEnglish = this.getAverageEnglish();
        let avrgFrench = this.getAverageFrench();
        let totalAverage = (avrgMath + avrgFrench + avrgEnglish) / 3;
        return totalAverage;
    }
    
    
    
    getBestGrade()/******************NE FONCTIONNE PAS****************/
    {
        let avrgEnglish = this.getAverageEnglish();
        let avrgFrench = this.getAverageFrench();
        let avrgMath = this.getAverageMath();
        let grades = [avrgEnglish, avrgFrench, avrgMath];
        let bestGrade = grades[0]
        
        
        for(let i = 0; i < this.grades.length; i++) {
            if (grades[i] > grades[i-1]) {
                let bestGrade = grades[i];
            }
    }
    
    }

}

let toto = new Student('Toto', 'Momo', [10, 20], [12, 14], [0, 6]);
console.log(toto.getAverageMath()); 
console.log(toto.getAverageFrench());
console.log(toto.getAverageEnglish());
console.log(toto.getTotalAverage());
console.log(toto.getBestGrade());