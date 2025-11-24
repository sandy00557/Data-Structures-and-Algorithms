/*What is a Queue?
 - Queue is a first in first out (FIFO) data structure.
 The first value inserted will be the first value to be out.
 .push(12),.push(15),.push(16),.push(11)
 [12,15,16,11]
 .pop() ->12
 .pop()->15


 Think of queue as a people standing in a line. First person standing will 
 be the first person out.

 UseCase:
 -In video games there will be a queue to join the battle room.
 -Background tasks on computer works based on queue.
 -Uploading resources.
 -printing/task processing.
  */

class Node{
    constructor(value){
        this.value=value;
        this.next=null;
        
    }
}

class Queue{
    constructor(){
        this.first=null;
        this.last=null;
        this.size=0;
    }
    /*Enqueue Pseudocode:
    -This function accepts some value.
    -Creates a new node using that value passes to the function.
    -If there are no nodes in the queue, set this node to be the first and last property of the queue */
    enqueue(val){
        var newNode=new Node(val);
        if(!this.first){
            this.first=newNode;
            this.last=newNode;
        }
        else{
            this.last.next=newNode;
            this.last=newNode;
        }
        return ++this.size;
    }
    /*
    If there is no first property, just return null.
    Store the first property in a variable.
    See if the first is the same as the last
    */
    dequeue(){
        if(!this.first) return null;
        var temp=this.first;
        if(this.first===this.last){
            this.first=null;
            this.last=null;
        }
        else{
            this.first=this.first.next;//move front pointer forward
        }
        this.size--;
        return temp.value;
    }
}


// WebDriverWait wait=new WebDriverWait(driver,Duration.ofSeconds(10));
// WebElement checkbox=wait.until(ExpectedConditions.elementToBeSelected(By.id("checkboxid")));

// WebDriverWait wait=new WebDriverWait(driver,Duration.ofSeconds(10));
// WebElement checkbox=wait.until(ExpectedConditions.elementToSelected(By.id("")));


// Select select=new Select(driver.findElement(By.id("dropdown")));
// Selecver.findElement(By.id("dropdown")));
// for(WebElement option : select.getOptions()){
//     System.out.println(option.getText());
// }

// //How to select multiple elements in select dropdown.
// // Step 1: The dropdown must have a multiple keyword like "<select id="dropdown" multiple>"
// Select mySelect=new Select(driver.findElement(By.id("dropdown")));
// if(mySelect.isMultiple()){
//     for(WebElement option : mySelect.getOptions()){
//         mySelect.selectByVisibleText(option.getText().trim());//trim will remove the white spaces
//     }
// }


// if(mySelect.isMultiple()){
//     for(WebElement option: mySelect.getOptions()){
//         mySelect.selectByVisibleText(option.getText().trim());
//     }

// }



// //Q)how to scroll to an element 
// WebElement element=driver.findElement(By.xpath(""));
// //-Scroll using JavaScript 
// JavascriptExecutor js=(JavascriptExecutor) driver;
// js.executeScript("arguments[0].scrollIntoView(true);",element);

// //Q)How to scroll without a javascript?
// //-It can be done using Action class in Selenium 4+
// Actions action=new Actions(driver);
// Actions action=new Actions(driver);
// action.scrollToElement(element).perform();


// /*
// Q)What is JavaScriptExecutor in Selenium?
// -It's an interface that lets you run JavaScript code direclty in the browser from your Java Selenium script.


// Q)Why do we need JavaScriptExecutor for scrolling?
// -Because Selenium WebDriver itself doesn’t have a native scroll method — JS gives control over the browser’s scroll behavior.


// Q)What’s the difference between scrollIntoView(true) and scrollIntoView(false)?
// scrollIntoView(true)
// ----------------------------------------
// |  [Element you want to scroll to]     |  ← at the top
// |  (Rest of page below it)             |
// ----------------------------------------

// scrollIntoView(false)
// ----------------------------------------
// |  (Rest of page above it)             |
// |  [Element you want to scroll to]     |  ← at the bottom
// ----------------------------------------


// Q)What’s the difference between scrollBy() and scrollTo()?
// Page Height: 3000px
// scrollBy(0, 500)
//   👇
//   Moves 500px *from current position*.

// scrollTo(0, 500)
//   👇
//   Goes *exactly to 500px* from the top.(always starts from the top of the page or bottom of the page.)
  

// */




