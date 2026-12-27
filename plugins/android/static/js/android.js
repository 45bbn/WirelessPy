
import { changeRes, sendKeyevent } from "./api.js";
import { bind } from "/static/js/core.js";

let controller = null;
let testInterval = null;

export function init() {
    console.trace("android.js init() executed");
    console.log("android.js loaded");

    // Create a new lifecycle controller
    controller = new AbortController();

    // setupNav(controller.signal);
    setupBtn(controller.signal);

    test()
}

function test() {
    testInterval = setInterval(() => {
        // const me = document.getElementById("changeRes")
        console.log("me")
    }, 1000);
}

function setupBtn(signal) {
    bind("#changeRes", "click", changeRes, { signal });
    bind("#sendKeyevent", "click", sendKeyevent, { signal });
}

function setupNav(signal) {
    const Input = document.getElementById("nav-data");
    const Output = document.getElementById("navigation-selector");

    if (!Input || !Output) return;

    Output.innerHTML = Input.innerHTML;

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.addEventListener("click", () => {
            const id = button.dataset.container;

            document.querySelectorAll(".content").forEach(container => {
                container.style.display = "none";
            });

            document.querySelectorAll(".nav-btn").forEach(el => {
                el.classList.remove("active");
            });

            button.classList.add("active");

            document.getElementById(id).style.display = "block";
        }, { signal });
    });
}

// function setupUtility() {
//     const Input = document.getElementById("utility-data");
//     const Output = document.getElementById("utility-selector");

//     if (!Input || !Output) return;

//     while (Input.firstChild) {
//         Output.appendChild(Input.firstChild);
//     }
// }

export function destroy() {
    console.log("android.js destroying...");

    // Remove all registered event listeners
    controller?.abort();
    controller = null;

    clearInterval(testInterval);
    testInterval = null;

    console.log("android.js destroyed");
}
