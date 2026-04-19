import { useState, useEffect } from 'react';
import { ConnectionQuality } from '../types';

export function useAdaptiveEngine() {
  const [latency, setLatency] = useState(120);
  const [packetLoss, setPacketLoss] = useState(0.01);
  const [quality, setQuality] = useState<ConnectionQuality>('good');

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate network fluctuations
      const newLatency = Math.max(20, Math.min(2000, latency + (Math.random() - 0.5) * 100));
      const newPacketLoss = Math.max(0, Math.min(2, packetLoss + (Math.random() - 0.5) * 0.1));
      
      setLatency(Math.round(newLatency));
      setPacketLoss(Number(newPacketLoss.toFixed(2)));

      if (newLatency > 1000) setQuality('poor');
      else if (newLatency > 500) setQuality('fair');
      else if (newLatency > 150) setQuality('good');
      else setQuality('excellent');

      // Random offline simulation
      if (Math.random() > 0.98) {
        setQuality('offline');
        setLatency(0);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [latency, packetLoss]);

  return { latency, packetLoss, quality };
}
