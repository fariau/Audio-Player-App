"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    ForwardIcon,
    PlayIcon,
    RewindIcon,
    PauseIcon,
    Volume2Icon,
} from "lucide-react";

interface Track {
    title: string;
    artist: string;
    src: string;
}

const AudioPlayerComponent: React.FC = () => {
    const [tracks] = useState<Track[]>([
        {
            title: "Song 1",
            artist: "Artist 1",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        },
        {
            title: "Song 2",
            artist: "Artist 2",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        },
        {
            title: "Song 3",
            artist: "Artist 3",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        },
    ]);

    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);

    const audioRef = useRef<HTMLAudioElement | null>(null);

    // 🎵 Play / Pause
    const handlePlayPause = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(() => { });
        }
        setIsPlaying(!isPlaying);
    };

    // ⏭ Next
    const handleNext = () => {
        setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    };

    // ⏮ Prev
    const handlePrev = () => {
        setCurrentTrackIndex((prev) =>
            prev === 0 ? tracks.length - 1 : prev - 1
        );
    };

    // ⏱ Time Update
    const handleTimeUpdate = () => {
        if (!audioRef.current) return;
        setCurrentTime(audioRef.current.currentTime);
    };

    // 📀 Metadata
    const handleLoadedMetadata = () => {
        if (!audioRef.current) return;
        setDuration(audioRef.current.duration);
    };

    // 🎯 Seek (Clickable Progress Bar)
    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!audioRef.current) return;
        const newTime = Number(e.target.value);
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    // 🔊 Volume Control
    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    // 🔄 Load Track
    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.src = tracks[currentTrackIndex].src;
        audioRef.current.load();
        if (isPlaying) audioRef.current.play();
    }, [currentTrackIndex]);

    // 🎵 Auto Next When End
    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.onended = handleNext;
    }, []);

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    };

    return (
        <div className="flex items-center justify-center h-screen bg-linear-to-br from-zinc-900 to-black text-white">
            <Card className="w-95 rounded-3xl shadow-2xl bg-zinc-800 border-none">
                <CardContent className="flex flex-col items-center gap-6 p-8">

                    {/* 🎵 Spinning Album */}
                    <div
                        className={`w-40 h-40 rounded-full bg-zinc-700 flex items-center justify-center text-5xl transition-all duration-500 ${isPlaying ? "animate-spin" : ""
                            }`}
                        style={{ animationDuration: "8s" }}
                    >
                        🎵
                    </div>

                    {/* Title */}
                    <div className="text-center">
                        <h2 className="text-xl font-bold">
                            {tracks[currentTrackIndex].title}
                        </h2>
                        <p className="text-zinc-400">
                            {tracks[currentTrackIndex].artist}
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full">
                        <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            value={currentTime}
                            onChange={handleSeek}
                            className="w-full accent-green-500"
                        />
                        <div className="flex justify-between text-xs text-zinc-400">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-6">
                        <Button variant="ghost" size="icon" onClick={handlePrev}>
                            <RewindIcon />
                        </Button>

                        <Button
                            onClick={handlePlayPause}
                            className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600"
                        >
                            {isPlaying ? <PauseIcon /> : <PlayIcon />}
                        </Button>

                        <Button variant="ghost" size="icon" onClick={handleNext}>
                            <ForwardIcon />
                        </Button>
                    </div>

                    {/* Volume */}
                    <div className="flex items-center gap-2 w-full">
                        <Volume2Icon size={18} />
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-full accent-green-500"
                        />
                    </div>

                    <audio
                        ref={audioRef}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                    />
                </CardContent>
            </Card>
        </div>
    );
};

export default AudioPlayerComponent;