import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [lastMessage, setLastMessage] = useState<{
        sourceId: string;
        value: number;
    }>({
        sourceId: props.sourceId,
        value: -1,
    });

    useEffect(() => {
        function callback(payload: number) {
            setLastMessage({
                sourceId: props.sourceId,
                value: payload,
            });
        }

        subscribe(props.sourceId, callback);

        return () => {
            unsubscribe(props.sourceId, callback);
        };
    }, [props.sourceId]);

    const message =
        lastMessage.sourceId === props.sourceId ? lastMessage.value : -1;

    return (
        <div>
            {props.sourceId}: {message}
        </div>
    );
}
