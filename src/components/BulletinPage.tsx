import React from "react";
import { useGetBulletinQuery } from "../services/bulletinApi";
import { EventRow } from "./EventRow";

export const BulletinPage = () => {
    const { data: events = [], isLoading, error } = useGetBulletinQuery();

    if (isLoading) {
        return <div className="state-box">Bülten yükleniyor...</div>;
    }

    if (error) {
        return <div className="state-box">Bülten yüklenirken hata oluştu.</div>;
    }

    return (
        <div className="bulletin">
            <h1>Bülten</h1>

            <div className="event-list">
                {events.map((event) => (
                    <EventRow key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};