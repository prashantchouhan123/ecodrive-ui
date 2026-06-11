// Dom Elements Hooks
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const btnAnalyze = document.getElementById('btnAnalyze');
const btnBack = document.getElementById('btnBack');

const elecSlider = document.getElementById('inputElec');
const travelSlider = document.getElementById('inputTravel');
const lpgSlider = document.getElementById('inputLpg');
const dietSelect = document.getElementById('inputDiet');

const elecDisplay = document.getElementById('elecDisplay');
const travelDisplay = document.getElementById('travelDisplay');
const lpgDisplay = document.getElementById('lpgDisplay');

const aggregateScore = document.getElementById('aggregateScore');
const insightsContainer = document.getElementById('dynamicInsights');

// Navigation Logics handling page state
btnAnalyze.addEventListener('click', () => switchPage(2));
btnBack.addEventListener('click', () => switchPage(1));

// Slider Event Registration for real-time calculation update loops
[elecSlider, travelSlider, lpgSlider, dietSelect].forEach(input => {
    input.addEventListener('input', runCarbonEngine);
});

// Run default compiler execution loop once
runCarbonEngine();

function switchPage(pageNumber) {
    if (pageNumber === 1) {
        page1.classList.remove('hidden');
        page2.classList.add('hidden');
    } else {
        page1.classList.add('hidden');
        page2.classList.remove('hidden');
    }
}

function runCarbonEngine() {
    const electricity = parseFloat(elecSlider.value);
    const travel = parseFloat(travelSlider.value);
    const lpg = parseFloat(lpgSlider.value);
    const dietType = dietSelect.value;

    // Update form labels
    elecDisplay.innerText = `${electricity} kWh/mo`;
    travelDisplay.innerText = `${travel} km/mo`;
    lpgDisplay.innerText = `${lpg} Cylinder${lpg > 1 ? 's' : ''}/mo`;

    // Mathematical Framework Conversions Algorithmic parameters
    const annualElecMetric = (electricity * 12 * 0.85) / 1000; 
    const annualTravelMetric = (travel * 12 * 0.14) / 1000;   
    const annualLpgMetric = (lpg * 12 * 42.5) / 1000;         
    
    let annualDietMetric = 1.5;
    if (dietType === 'heavy-meat') annualDietMetric = 2.9;
    if (dietType === 'vegetarian') annualDietMetric = 1.2;
    if (dietType === 'vegan') annualDietMetric = 0.7;

    // Direct string status metrics modifications
    const globalTotalScore = annualElecMetric + annualTravelMetric + annualLpgMetric + annualDietMetric;
    aggregateScore.innerText = globalTotalScore.toFixed(2);

    const maximumScaleBoundary = 15.0; // Maximum allowed reference score scale configuration

    // Update charts dimensions data blocks dynamically
    updateVisualMetrics('barElec', 'barElecText', annualElecMetric, maximumScaleBoundary);
    updateVisualMetrics('barTravel', 'barTravelText', annualTravelMetric, maximumScaleBoundary);
    updateVisualMetrics('barLpg', 'barLpgText', annualLpgMetric, maximumScaleBoundary);
    updateVisualMetrics('barDiet', 'barDietText', annualDietMetric, maximumScaleBoundary);

    renderRoadmap(electricity, travel, dietType);
}

function updateVisualMetrics(barId, textId, rawValue, boundaryScale) {
    const percentageWidth = Math.min(100, (rawValue / boundaryScale) * 100);
    document.getElementById(barId).style.width = `${percentageWidth}%`;
    document.getElementById(textId).innerText = `${rawValue.toFixed(2)} Tons`;
}

function renderRoadmap(elec, trav, diet) {
    insightsContainer.innerHTML = ''; // Wipe trace state container updates

    if (elec > 350) {
        insightsContainer.innerHTML += `
            <li class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex gap-3 items-start">
                <span class="text-emerald-400 font-bold text-sm">01</span>
                <div>
                    <h4 class="text-white font-semibold text-xs uppercase tracking-wider mb-1">Optimize Power Grid Dependency</h4>
                    <p class="leading-relaxed text-slate-300">Your power profile exceeds efficiency quotas. Transitions toward smart automation blocks or micro-solar storage modules can offset your annual output parameters significantly.</p>
                </div>
            </li>`;
    }
    if (trav > 800) {
        insightsContainer.innerHTML += `
            <li class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex gap-3 items-start">
                <span class="text-cyan-400 font-bold text-sm">02</span>
                <div>
                    <h4 class="text-white font-semibold text-xs uppercase tracking-wider mb-1">Deploy Multi-modal Transit Protocols</h4>
                    <p class="leading-relaxed text-slate-300">Commutes profile denotes extended single-occupant mileage. Integrating combined rail transport parameters or standard EV carpool platforms reduces aggregate travel volume by 22%.</p>
                </div>
            </li>`;
    }
    if (diet === 'heavy-meat' || diet === 'balanced') {
        insightsContainer.innerHTML += `
            <li class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex gap-3 items-start">
                <span class="text-amber-400 font-bold text-sm">03</span>
                <div>
                    <h4 class="text-white font-semibold text-xs uppercase tracking-wider mb-1">Nutritional Structural Mitigation</h4>
                    <p class="leading-relaxed text-slate-300">Altering resource allocation balances via dedicated vegan transitions twice weekly cuts structural agricultural demand indexes effortlessly.</p>
                </div>
            </li>`;
    }

    if (insightsContainer.innerHTML === '') {
        insightsContainer.innerHTML = `
            <li class="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center font-medium text-emerald-400">
                🎉 Optimization complete! High efficiency performance detected across all target sectors.
            </li>`;
    }
}