import { ethers } from "https://cdnjs.cloudflare.com/ajax/libs/ethers/6.7.0/ethers.min.js"; 
import {ABI} from "./fundAbi.js";

const provider = new ethers.BrowserProvider(window.ethereum)//const provider = new ethers.providers.Web3Provider(window.ethereum)
const contractAddress = "0x71C95911E9a5D330f4D621842EC243EE1343292e";

function clearResult() {
    if (document.querySelector(".result").innerHTML !== "") {
        setTimeout(() => {
            document.querySelector(".result").innerHTML = "";
        }, 10000);
    }
}

export function showDonationDiv() {
    var donationDiv = document.querySelector(".donation-div");
    if (donationDiv.style.display === "none") {
        donationDiv.style.display = "block";
    } else {
        donationDiv.style.display = "none";
    }
}

// This function is used to check if the user has MetaMask installed
export function checkMetaMask() {

    if (typeof window.ethereum !== 'undefined') {
        accreq();
    }
    else if (typeof window.ethereum === 'undefined') {
        document.querySelector('.result').innerHTML = "Please install Ethereum Provider";
        clearResult();
    }
    else {
        document.querySelector('.result').innerHTML = "Error Connecting Ethereum Provider";
        clearResult();
    }
}

// This function is used to request the user to connect their Ethereum account
async function accreq() {
    try {
        await provider.send("eth_requestAccounts", []);
        document.querySelector(".result").innerHTML = "Account connected";
        checkaccountconnection();
        clearResult();

    } catch (error) {
        if (error.code === 4001) {
            document.querySelector(".result").innerHTML = "Please connect to MetaMask to proceed with the donation.";
        } else {
            document.querySelector(".result").innerHTML = "Error connecting to MetaMask: " + error.message;
        }
        clearResult();
    }
}

// This function is used to check if the user is connected to their Ethereum account
async function checkaccountconnection() {
    const acc = await provider.send("eth_accounts",[]);
    if (acc.length > 0) {
        const userfundingvalue = document.querySelector('.userfundingvalue');
        userfundingvalue.style.display = "inline-block";
        document.querySelector('.fund').addEventListener('click', fund);

    } else {
        document.querySelector('.result').innerHTML = "Cannot connect to account ";
        clearResult();
    }
}

// This function is used to fund the contract
// It takes the user input value and converts it to wei
async function fund() {
    const signer =  await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, ABI,signer);

        const tx = await  contract.fund({
            value: ethers.parseEther(document.querySelector('.userfundingvalue').value),
        }) 
        tx.wait(1)

              .then(() => {
            document.querySelector('.result').style.color = "green";
            document.querySelector('.result').innerHTML = "Transaction sent with hash" + tx.hash;
            clearResult();
        })  .catch((error) => {
            document.querySelector('.result').style.color = "red";
            document.querySelector('.result').innerHTML = "Error sending transaction" + error;
            clearResult();
        })
}



/*
wallet_switchEthereumChain
Summary: Switches the wallet's active Ethereum chain.
Requests that the wallet switches its active Ethereum chain. Specified by EIP-3326.

*/

export function changebtntxt() {
    document.querySelector(".fund").innerHTML = 'send';
} 