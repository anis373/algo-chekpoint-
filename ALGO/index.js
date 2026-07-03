function analyzeSentence(sentence) {
    let length = 0;
    let words = 1; 
    let vowels = 0;
    
    
    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];
        
        length++; 
        
        
        if (ch === ' ') {
            words++;
        }
        
        
        if ('aeiouAEIOU'.includes(ch)) {
            vowels++;
        }
        
        
        if (ch === '.') {
            break;
        }
    }
    
    console.log("Length of sentence:", length);
    console.log("Number of words:", words);
    console.log("Number of vowels:", vowels);
}


analyzeSentence("let's learn with go my code.");

