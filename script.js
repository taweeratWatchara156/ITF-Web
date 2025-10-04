const log = document.getElementById("header-log")
const change_button = document.getElementsByClassName("changeButton")
var current_account_input = document.getElementById("current-account")
var current_cash_input = document.getElementById("current-cash")
var dw_amount_input = document.getElementById("dw-amount")
var dw_selector = document.getElementsByClassName("dw-selector")[0]
var current_account = Number(current_account_input.value)
var current_cash = Number(current_cash_input.value)
var count = 1

function addMessageToLog(msg) {
    log.value += msg + "\n"
}

function change_balance(){
    if (current_account_input.value < 0 || current_cash_input.value < 0){
        addMessageToLog("Input can't be negative!")
        return
    }

    count++
    current_account = Number(current_account_input.value)
    current_cash = Number(current_cash_input.value)
    addMessageToLog(`${count}, Current account balance: ${current_account}, Current cash balance: ${current_cash}`)
}

function dw_button(){
    if (dw_selector.value == "deposit"){
        if (current_cash < dw_amount_input.value){
            addMessageToLog("Couldn't deposit entered balance. (Insufficient cash balance)")
            return
        }

        count++
        current_account += Number(dw_amount_input.value)
        current_cash -= Number(dw_amount_input.value)
        addMessageToLog(`${count}, Current account balance: ${current_account}, Current cash balance: ${current_cash}`)
    }else{
        if (current_account < dw_amount_input.value){
            addMessageToLog("Couldn't withdraw entered balance. (Insufficient cash balance)")
            return
        }

        count++
        current_account -= Number(dw_amount_input.value)
        current_cash += Number(dw_amount_input.value)
        addMessageToLog(`${count}, Current account balance: ${current_account}, Current cash balance: ${current_cash}`)
    } 
}