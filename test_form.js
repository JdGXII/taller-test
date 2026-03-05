/*
/////////// MANUAL TESTS ////////////
Submit button submit the forms

TCs:
-Verify the submit button submits the form when filled correctly
-Verify the submit button triggers error validations for incorrect fields
-Verify all fields are required
-Verify fields character limits
-Verify email formatting 

Edge cases:
-No success message after completion
-The form does not clear the data after submission
-Form erases data when there's a validation error
-Vague or unhelpful error messages
-Exposing backend or server information after submission
*/

/////////// UI AUTOMATION ////////////
test("Form Submission Works") => () {
    
    var userNameTextBox = page.find("#userName");
    var userEmailTextBox = page.find("#userEmail");
    var currentAddressTextArea = page.find("#currentAddress");
    var permanentAddressTextArea = page.find("#permanentAddress");
    var submitButton = page.find("#submit");

    var userNameResult = page.find("p#name");
    var userEmailResult  = page.find("p#email");
    var currentAddressResult  = page.find("p#currentAddress");
    var permanentAddressResult  = page.find("p#permanentAddress"); 

    var userNameValue = "John Doe";
    var userEmailValue = "john.doe@example.com";
    var currentAddressValue = "Address: 123 Main St";
    var permanentAddressValue = "Address: 456 Secondary St";

    userNameTextBox.fill(userNameValue)
    userEmailTextBox.fill(userEmailValue)
    currentAddressTextArea.fill(currentAddressValue)
    permanentAddressTextArea.fill(permanentAddressValue)

    submitButton.click()

    expect(userNameResult).toBe(userNameValue);
    expect(userEmailResult).toBe(userEmailValue);
    expect(currentAddressResult).toBe(currentAddressValue);
    expect(permanentAddressResult).toBe(permanentAddressValue);
}

/////////// API AUTOMATION ////////////
function httpGet(url){
    return new Promise((resolve, reject))=> {
        https.get(url, (response)) => {
            let body = "";
            response.on('end', () => resolve({status: response.statusCode, body}));
        }
    }
}

async function ApiTest(){
    const {status, body} = await httpGet("https://jsonplaceholder.typicode.com/posts/1");

    if(status !== 200)
        throw new Error(`Expected Status Code to be 200 but received ${status}`)

    let data;
    try{
        data = JSON.parse(body);
    }
    catch {
        throw new Error("API Data Not Valid")
    }

    //keys: userId, id, title, body
    const requiredKeys = ["userId", "id", "title", "body"];
    for(const key of requiredKeys){
        if(!(key in data))
            throw new Error(`Required Key ${key} not found in API response`)
    }

    if(data.id !== 1)
        throw new Error(`Id field expected 1 and received ${data.id}`)

    console.log("All Tests Passed")
}