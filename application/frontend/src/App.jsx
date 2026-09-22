import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const fetchOperations = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/api/operations/current"
            );

            setData(response.data);
            setError(null);

        } catch (err) {

            console.error(err);

            setError(
                "Unable to connect to Foresite."
            );

        }

    };


    useEffect(() => {

        fetchOperations();

        const interval = setInterval(
            fetchOperations,
            2000
        );

        return () => clearInterval(interval);

    }, []);


    if (error) {

        return (
            <div className="app">

                <h1>FORESITE</h1>

                <div className="error">
                    ⚠ {error}
                </div>

            </div>
        );

    }


    if (!data) {

        return (
            <div className="app">

                <h1>FORESITE</h1>

                <p>
                    Connecting to operations engine...
                </p>

            </div>
        );

    }


    return (

        <div className="app">

            <header>

                <div>

                    <h1>FORESITE</h1>

                    <p>
                        AI Operations Manager
                    </p>

                </div>

                <div className="status">

                    ● LIVE

                </div>

            </header>


            <main>

                <section className="overview">
                    <div
                        className={`operational-status ${(
                            data.operational_status?.status ?? "UNKNOWN"
                        ).toLowerCase()}`}
                    >
                        <span>OPERATIONAL STATUS</span>

                        <h3>
                            {data.operational_status?.label ?? "Unknown Status"}
                        </h3>

                        <p>
                            {data.operational_status?.message ?? "No status information available."}
                        </p>

                        <small>
                            Severity: {data.operational_status?.severity ?? "UNKNOWN"}
                        </small>

                        <div className="recommendation">
                            <strong>RECOMMENDED ACTION</strong>
                            <p>
                                {data.operational_status?.recommendation ??
                                    "No immediate action required."}
                            </p>
                        </div>
                    </div>
                    <h2>
                        Operational Overview
                    </h2>

                    <div className="metrics">

                        <div className="metric">

                            <span>People</span>

                            <strong>
                                {data.detections?.people_visible ?? 0}
                            </strong>

                        </div>


                        <div className="metric">

                            <span>Boxes</span>

                            <strong>
                                {data.detections?.boxes_visible ?? 0}
                            </strong>

                        </div>

                    </div>

                </section>


                <section>

                    <h2>
                        Zones
                    </h2>

                    <div className="zones">

                        {Object.entries(data.zones || {}).map(([zoneName, zoneData]) => {
                            const zoneNameUpper = zoneName.toUpperCase();

                            const zoneEvents = (data.events || []).filter((event) =>
                                event.type?.toUpperCase().includes(zoneNameUpper)
                            );

                            const zoneEvent = zoneEvents[0];

                            let zoneStatus = "normal";

                            if (zoneEvent) {
                                const eventType = zoneEvent.type?.toUpperCase() || "";

                                if (eventType.includes("BOTTLENECK")) {
                                    zoneStatus = "critical";
                                } else if (
                                    eventType.includes("CONGESTION") ||
                                    eventType.includes("ACCUMULATION")
                                ) {
                                    zoneStatus = "warning";
                                } else if (eventType.includes("IDLE")) {
                                    zoneStatus = "idle";
                                }
                            }

                            return (
                                <div className={`zone ${zoneStatus}`} key={zoneName}>
                                    <h3>{zoneName}</h3>

                                    <p>
                                        People: {zoneData.people ?? 0}
                                    </p>

                                    <p>
                                        Boxes: {zoneData.boxes ?? 0}
                                    </p>

                                    <div className="zone-status">
                                        {zoneStatus === "normal" && "● NORMAL"}
                                        {zoneStatus === "idle" && "● IDLE"}
                                        {zoneStatus === "warning" && "● ATTENTION"}
                                        {zoneStatus === "critical" && "● CRITICAL"}
                                    </div>

                                    {zoneEvent && (
                                        <p className="zone-event">
                                            {zoneEvent.description}
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                    </div>

                </section>

                <section className="flow-section">

                    <h2>
                        Operational Flow
                    </h2>

                    <div className="flow-path">

                        <div className="flow-zone">

                            <span>
                                LOADING
                            </span>

                            <strong>
                                {data.flow?.loading_to_processing ?? 0}
                            </strong>

                            <small>
                                movements → Processing
                            </small>

                        </div>


                        <div className="flow-arrow">
                            →
                        </div>


                        <div className="flow-zone">

                            <span>
                                PROCESSING
                            </span>

                            <strong>
                                {data.flow?.processing_to_storage ?? 0}
                            </strong>

                            <small>
                                movements → Storage
                            </small>

                        </div>


                        <div className="flow-arrow">
                            →
                        </div>


                        <div className="flow-zone">

                            <span>
                                STORAGE
                            </span>

                            <strong>
                                {data.flow?.completed_journeys ?? 0}
                            </strong>

                            <small>
                                completed journeys
                            </small>

                        </div>

                    </div>


                    <div className="flow-metrics">

                        <div>

                            <span>
                                ACTIVE JOURNEYS
                            </span>

                            <strong>
                                {data.flow?.active_journeys ?? 0}
                            </strong>

                        </div>


                        <div>

                            <span>
                                COMPLETED JOURNEYS
                            </span>

                            <strong>
                                {data.flow?.completed_journeys ?? 0}
                            </strong>

                        </div>


                        <div>

                            <span>
                                AVG JOURNEY TIME
                            </span>

                            <strong>
                                {data.flow?.average_journey_seconds
                                    ? `${Math.round(
                                        data.flow.average_journey_seconds
                                    )}s`
                                    : "—"}
                            </strong>

                        </div>

                    </div>

                </section>
                <section>

                    <h2>
                        Operational Events
                    </h2>

                    <div className="events">

                        {(data.events || []).length === 0 ? (

                            <p>
                                No active operational events.
                            </p>

                        ) : (

                            data.events.map(
                                (event, index) => (

                                    <div
                                        className="event"
                                        key={index}
                                    >

                                        {event.message ||
                                            event.description ||
                                            JSON.stringify(event)}

                                    </div>

                                )
                            )

                        )}

                    </div>

                </section>

            </main>

        </div>

    );

}


export default App;