// Create a loading component using primereact spinner

import { ProgressSpinner } from 'primereact/progressspinner';

export default function Loading() {
    return (
        <div style={{height: '90vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <ProgressSpinner />
        </div>
    );
}