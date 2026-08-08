'use client';

import { Sentence as SentenceType } from '@/types/comparison';
import { useHover } from '@/lib/comparison/hover-context';
import { memo } from 'react';

interface SentenceProps {
  sentence: SentenceType;
}

const SentenceComponent = ({ sentence }: SentenceProps) => {
  const { hoveredEvidenceId, setHoveredEvidenceId } = useHover();

  // Legacy support for old text-based sentences
  if (sentence.text && !sentence.segments) {
    return <span className="inline">{sentence.text} </span>;
  }

  const segments = sentence.segments || [];

  return (
    <span className="inline">
      {segments.map((segment, index) => {
        // Plain text segment - not hoverable
        if (!segment.evidenceId) {
          return (
            <span key={index} className="inline">
              {segment.text}
            </span>
          );
        }

        // Evidence statistic - individually hoverable with zero layout shift
        const isHighlighted = hoveredEvidenceId === segment.evidenceId;

        return (
          <span
            key={index}
            data-evidence-id={segment.evidenceId}
            onMouseEnter={() => setHoveredEvidenceId(segment.evidenceId!)}
            onMouseLeave={() => setHoveredEvidenceId(null)}
            className={`
              inline font-semibold cursor-pointer transition-colors duration-100
              ${isHighlighted 
                ? 'text-amber-600 underline decoration-2 decoration-amber-400 underline-offset-2' 
                : 'text-gray-800 underline decoration-1 decoration-dotted decoration-gray-400 underline-offset-2'
              }
            `}
            style={{
              // Ensure zero layout shift - maintain exact same dimensions
              display: 'inline',
              padding: 0,
              margin: 0,
              border: 'none',
            }}
          >
            {segment.text}
          </span>
        );
      })}
      {' '}
    </span>
  );
};

SentenceComponent.displayName = 'Sentence';

export const Sentence = memo(SentenceComponent);
