import { useEffect, useState } from "react";
import "../styles/Chords.css";
import {Chord, Allchords} from "../App";
import { invoke } from '@tauri-apps/api/core';
import type { Dispatch, SetStateAction } from "react";

type Props = {
    selectedChord : Chord | null;
    setSelectedChord: Dispatch<SetStateAction<Chord | null>>;
}
async function getChords(): Promise<Allchords[]> {
    return await invoke<Allchords[]>('get_chords');
}

export default function Chords({selectedChord, setSelectedChord}:Props) {
    const [chords, setchords] = useState<Allchords[]>([]);

    useEffect(() => {
    async function loadChords() {
        try {
            setchords(await getChords()) 
        } catch (error) {
            console.error("Erreur lors du chargement des accords :", error);
        }
        }
        loadChords();
    }, []);
    
    useEffect(()=>{
        console.log(chords)
    },[chords])

    return(
        <section className="selector">
            <div className="screen">
                <div className="chords">
                    { chords ?
                        chords.map((c, i)=>(
                            <div className="type">
                                <p className="selectorTitle ctitle" key={i}>{c.chord_type}</p>
                                <div className="chcontainer">
                                    { c.chords.map((ch, n)=>(
                                            <button 
                                            className={`chordButton ${selectedChord?.symbol === ch.symbol ? "selected" : ""}`}
                                            key={n}
                                            onClick={()=>setSelectedChord(ch)}
                                                >{ch.symbol}
                                            </button>
                                        ))
                                    }
                                </div>
                            </div>
                        ))
                        :
                        ""
                    }
                </div>
            </div>
        </section>
    )
}