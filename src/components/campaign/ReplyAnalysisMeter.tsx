"use client";

import React from "react";

export function ReplyAnalysisMeter() {
  return (
    <div className="gauge mx-auto">
      <style dangerouslySetInnerHTML={{ __html: `
        .gauge {
          width: 100%;
          max-width: 352px;
          height: auto;
          aspect-ratio: 352 / 213;
          background: #ffffff;
          overflow: hidden;
        }

        .gauge svg {
          display: block;
          width: 100%;
          height: auto;
        }

        .tick {
          fill: none;
          stroke-width: 13.5px;
          stroke-linecap: round;
        }

        .b1, .b2, .b3 { stroke: #3762ee; }
        .b4 { stroke: #3d67ef; }
        .b5 { stroke: #436cf0; }
        .b6 { stroke: #4a71f2; }
        .b7 { stroke: #5076f3; }
        .b8 { stroke: #567bf4; }
        .b9 { stroke: #5c80f5; }
        .b10 { stroke: #6285f7; }
        .b11 { stroke: #6386f7; }
        .b12 { stroke: #688af8; }
        .b13, .b14 { stroke: #6c8df9; }

        .off {
          stroke: #bcc1d1;
        }

        .inner-arc {
          fill: none;
          stroke: #bcc1d1;
          stroke-width: 1.45px;
          stroke-linecap: round;
          stroke-dasharray: 4 7.2;
        }

        .value {
          font-family: "Inter", sans-serif;
          font-size: 35px;
          font-weight: 800;
          fill: #334155;
          letter-spacing: -0.8px;
        }

        .label {
          font-family: "Inter", sans-serif;
          font-size: 21px;
          font-weight: 700;
          fill: #5e5873;
          letter-spacing: -0.35px;
        }
      `}} />
      <svg viewBox="0 0 352 213" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="topHalf">
            <rect x="0" y="0" width="352" height="181" />
          </clipPath>
        </defs>

        <g clipPath="url(#topHalf)">
          <line className="tick b1"  x1="37" y1="180" x2="63" y2="180" transform="rotate(0 180 180)" />
          <line className="tick b2"  x1="37" y1="180" x2="63" y2="180" transform="rotate(10 180 180)" />
          <line className="tick b3"  x1="37" y1="180" x2="63" y2="180" transform="rotate(20 180 180)" />
          <line className="tick b4"  x1="37" y1="180" x2="63" y2="180" transform="rotate(30 180 180)" />
          <line className="tick b5"  x1="37" y1="180" x2="63" y2="180" transform="rotate(40 180 180)" />
          <line className="tick b6"  x1="37" y1="180" x2="63" y2="180" transform="rotate(50 180 180)" />
          <line className="tick b7"  x1="37" y1="180" x2="63" y2="180" transform="rotate(60 180 180)" />
          <line className="tick b8"  x1="37" y1="180" x2="63" y2="180" transform="rotate(70 180 180)" />
          <line className="tick b9"  x1="37" y1="180" x2="63" y2="180" transform="rotate(80 180 180)" />
          <line className="tick b10" x1="37" y1="180" x2="63" y2="180" transform="rotate(90 180 180)" />
          <line className="tick b11" x1="37" y1="180" x2="63" y2="180" transform="rotate(100 180 180)" />
          <line className="tick b12" x1="37" y1="180" x2="63" y2="180" transform="rotate(110 180 180)" />
          <line className="tick b13" x1="37" y1="180" x2="63" y2="180" transform="rotate(120 180 180)" />
          <line className="tick b14" x1="37" y1="180" x2="63" y2="180" transform="rotate(130 180 180)" />

          <line className="tick off" x1="37" y1="180" x2="63" y2="180" transform="rotate(140 180 180)" />
          <line className="tick off" x1="37" y1="180" x2="63" y2="180" transform="rotate(150 180 180)" />
          <line className="tick off" x1="37" y1="180" x2="63" y2="180" transform="rotate(160 180 180)" />
          <line className="tick off" x1="37" y1="180" x2="63" y2="180" transform="rotate(170 180 180)" />
          <line className="tick off" x1="37" y1="180" x2="63" y2="180" transform="rotate(180 180 180)" />

          <path className="inner-arc" d="M 80 180 A 100 100 0 0 1 280 180" />
        </g>

        <text className="value" x="180" y="146" textAnchor="middle">80%</text>
        <text className="label" x="181" y="180" textAnchor="middle">Discussions</text>
      </svg>
    </div>
  );
}
