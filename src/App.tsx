import React from "react";
import { BulletinPage } from "./components/BulletinPage";
import { Betslip } from "./components/BetSlip";
import "./styles.css";

function App() {

    return (
        <main className="app-layout">
            <section className="bulletin-section">
                <BulletinPage />
            </section>

            <aside className="betslip-section">
                <Betslip />
            </aside>
        </main>
    )
}

export default App;