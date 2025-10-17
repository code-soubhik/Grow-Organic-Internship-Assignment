import React, { useState, useEffect, useRef, memo } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { getArtworkByPage } from '../services/ArtworkService';
import { Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';
import type { PaginationType } from '../types/pagination';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import Loading from '../components/Loading';

function Table() {
    const [first, setFirst] = useState<number>(0);
    const [showDropDown, setShowDropDown] = useState<boolean>(false);
    const [data, setData] = useState<any>([]);
    const [page, setPage] = useState<number>(1);
    const [pagination, setPagination] = useState<PaginationType | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedRowData, setSelectedRowData] = useState<{ id: string }[]>();
    const [nRowInput, setNRowInput] = useState<number>(NaN);

    const dropDownRef = useRef<any | null>(null);

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        console.log("onpagechnage: ", event);
        setPage(event.page + 1);
        setFirst(event.first);
    };

    useEffect(() => {
        if (!loading || pagination == null) {
            setLoading(true);
            getArtworkByPage(page)
                .then((res) => {
                    setData(res.data);
                    setPagination(res.pagination);
                })
                .catch((err) => {
                    console.error(err);
                })
                .finally(() => {
                    setLoading(false);
                });
        }
    }, [page]);

    const handleSelectRowDropDown = (event: React.MouseEvent<HTMLElement>) => {
        if (dropDownRef.current === null) return;
        if (showDropDown) {
            dropDownRef.current.hide(event);
            setShowDropDown(false);
        } else {
            dropDownRef.current.show(event);
            setShowDropDown(true);
        }
    };

    const handleSelectNrows = async () => {
        if (!pagination || !nRowInput || isNaN(nRowInput) || nRowInput <= 0) {
            console.warn("Invalid row input");
            return;
        }

        setLoading(true);
        try {
            const pagesNeeded = Math.ceil(nRowInput / pagination.limit);
            const allRows: any[] = [];

            // Start from current page
            let current = page;

            for (let i = 0; i < pagesNeeded; i++) {
                const res = await getArtworkByPage(current);
                allRows.push(...res.data);

                // Break early if we reach total pages
                if (current >= pagination.total_pages) break;
                current++;
            }

            const limitedRows = allRows.slice(0, nRowInput);
            const selected = limitedRows.map((item: any) => ({ id: item.id }));

            setSelectedRowData(selected);

            console.log("Selected", selected.length, "rows");
        } catch (err) {
            console.error("Error selecting rows:", err);
        } finally {
            setLoading(false);
        }
    };


    const handleSelectRow = (e: any) => {
        console.log(e)
        const newselected: { id: string }[] = [];
        e.value.forEach((item: any) => {
            newselected.push({ id: item.id });
        });
        setSelectedRowData(newselected);
    };


    return (
        <>
            {!pagination ? <Loading /> : <div className="card">
                <OverlayPanel ref={dropDownRef} dismissable={true}>
                    <div>
                        <InputText keyfilter="int" placeholder="Select Rows..." onChange={(e) => { setNRowInput(parseInt(e.target.value)) }} />
                    </div>
                    <div className='mt-2 flex justify-content-end'>
                        <Button label="Submit" onClick={handleSelectNrows} />
                    </div>
                </OverlayPanel>

                <DataTable
                    value={data}
                    loading={loading}
                    selectionMode={'multiple'}
                    selection={selectedRowData}
                    onSelectionChange={handleSelectRow}
                    dataKey="id"
                    tableStyle={{ minHeight: "100vh", minWidth: '50rem' }}
                >
                    <Column selectionMode="multiple" headerStyle={{ width: '1rem' }}></Column>
                    <Column header={<i onClick={handleSelectRowDropDown} style={{ cursor: "pointer" }} className={`pi ${showDropDown ? "pi-angle-up" : "pi-angle-down"}`}></i>}></Column>
                    <Column field="title" header="Title"></Column>
                    <Column field="place_of_origin" header="Place"></Column>
                    <Column field="artist_display" header="Artist Display"></Column>
                    <Column field="inscriptions" header="Inscriptions"></Column>
                    <Column field="date_start" header="Start Date"></Column>
                    <Column field="date_end" header="End Date"></Column>
                </DataTable>
                <Paginator first={first} rows={12} totalRecords={pagination.total_pages * 12} rowsPerPageOptions={[12]} onPageChange={onPageChange} />
            </div>}
        </>
    );
}

export default memo(Table);