
function clearResult() {
    if (document.querySelector(".result").innerHTML !== "") {
        setTimeout(() => {
            document.querySelector(".result").innerHTML = "";
        }, 7000);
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


// keep a module-scoped provider reference so all functions can access it
let provider; 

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

async function checkaccountconnection() {
    const acc = await window.ethereum.request({ method: 'eth_accounts' });
    if (acc.length > 0) {
        const userfundingvalue = document.querySelector('.userfundingvalue');
        userfundingvalue.style.display = "inline-block";
        document.querySelector('.fund').addEventListener('click', fund);

    } else {
        document.querySelector('.result').innerHTML = "Cannot connect to account ";
        clearResult();
    }
}




 async  function fund() {
    // use the shared provider variable which should have been set in accreq
    if (!provider) provider = window.ethereum;
    const receipent_address = "0x8858Bd708790c5117C4079353B375f3C11686aA1";
    const userfundvalue = document.querySelector('.userfundingvalue').value;
    const valueInWei = BigInt(userfundvalue * 10 ** 18).toString(16); //userfundvalue * 10 ** 18 :- convert to wei
    provider.request({
        method: 'eth_sendTransaction',
        params: [{
            from: window.ethereum.selectedAddress,
            to: receipent_address,
            value: '0x'+ valueInWei,
            maxPriorityFeePerGas: '0x3b9aca00',
            maxFeePerGas: '0x3b9aca00',
            nonce: '0x0',
            chainId: "31337"
        }]
    })
  .then((txHash) => {
    document.querySelector('.result').style.color = "green";
    document.querySelector('.result').innerHTML = "Transaction sent with hash: " + txHash;
    clearResult();})

    .catch((error) => {
        document.querySelector('.result').style.color = "red";
        document.querySelector('.result').innerHTML = "Error sending transaction" + error.message;   
    })
  
      
}

/*
wallet_switchEthereumChain
Summary: Switches the wallet's active Ethereum chain.
Requests that the wallet switches its active Ethereum chain. Specified by EIP-3326.

*/


async function accreq() {
    try {

        // make sure provider is assigned before use
        provider = window.ethereum;
        provider.request({ method: 'eth_requestAccounts' })
            .then((accounts) => {
                const account = accounts[0];
                document.querySelector('.result').innerHTML = "Connected to account: " + account;
                checkaccountconnection();
                clearResult();

            })
            .catch((error) => {
                if (error.code === 4001) {
                    document.querySelector('.result').innerHTML = "You canceled the connection request <br>You should connect to your account to donate";
                    clearResult();
                } else {
                    document.querySelector('.result').innerHTML = "Error connecting to account" + error.message;
                    clearResult();
                }

            });
    } catch (error) {
        document.querySelector(".result").innerHTML = "Error exists :-" + error;
        clearResult();
    }
}
export function changebtntxt() {
    document.querySelector(".fund").innerHTML = 'send';
} 
