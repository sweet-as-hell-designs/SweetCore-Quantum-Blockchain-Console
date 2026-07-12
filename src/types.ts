/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LogEntry {
  timestamp: string;
  subsystem: 'HUD' | 'ORACLE' | 'SWARM' | 'VECTOR' | 'SYSTEM';
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
}

export interface QubitParam {
  name: string;
  instructionSet: 'gate-based' | 'Majorana';
  speed: 'ns' | 'us';
  errorRateStr: string;
  errorRate: number; // e.g. 10^-6 -> 0.000001
}

export interface BallotState {
  id: string;
  electionId: string;
  candidateId: string;
  terminalId: string;
  timestampNs: number;
  commitmentHash: string;
  status: 'initialized' | 'validated' | 'committed';
}

export interface WallWalkerNode {
  id: number;
  x: number;
  y: number;
  state: 0 | 1; // 0 = uncollapsed potential, 1 = absolute presence
  decay: number; // 0.0 to 1.0 (1.0 is full coherence)
  lastTriggeredMs: number;
}
