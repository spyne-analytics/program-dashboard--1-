import { google } from 'googleapis';
import type { GoogleSheetsRow, Program, Task } from './types';

const SHEET_ID = '1u5QU1aI2pDJgc5koh8cLoHpYPDwLSuwe0uun9uhPcRM';
const SHEET_NAME = 'Programs';

export async function getGoogleSheetsData(): Promise<Program[]> {
  try {
    // For public sheets, we can use a simple fetch approach
    // The sheet needs to be publicly accessible
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${SHEET_NAME}`,
      {
        cache: 'no-store', // Always fetch fresh data
        headers: {
          'Cache-Control': 'no-cache',
        },
      }
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }
    
    const csvText = await response.text();
    
    if (!csvText || csvText.trim().length === 0) {
      throw new Error('No data received from Google Sheets');
    }
    
    const rows = parseCSV(csvText);
    
    if (rows.length === 0) {
      throw new Error('No data rows found in the sheet');
    }
    
    // Skip header row and filter out empty rows
    const dataRows = rows.slice(1).filter(row => row.length > 0 && row[0]?.trim());
    
    if (dataRows.length === 0) {
      throw new Error('No valid data rows found after filtering');
    }
    
    return transformToPrograms(dataRows);
  } catch (error) {
    console.error('Error fetching Google Sheets data:', error);
    throw error;
  }
}

function parseCSV(csvText: string): string[][] {
  const lines = csvText.split('\n');
  const result: string[][] = [];
  
  for (const line of lines) {
    if (line.trim()) {
      // Simple CSV parsing - handles quoted fields
      const row: string[] = [];
      let current = '';
      let inQuotes = false;
      
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          row.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      
      row.push(current.trim());
      result.push(row);
    }
  }
  
  return result;
}

function transformToPrograms(rows: string[][]): Program[] {
  const programMap = new Map<string, Program>();
  
  rows.forEach((row, index) => {
    if (row.length < 11) return; // Skip incomplete rows
    
    const [
      programName,
      taskName,
      team,
      priority,
      programOwner,
      taskOwner,
      status,
      eta,
      completionDate,
      documentLinks,
      notes
    ] = row;
    
    if (!programName?.trim()) return;
    
    const task: Task = {
      id: `${programName}-${index}`,
      name: taskName?.trim() || '',
      team: team?.trim() || '',
      priority: (priority?.trim() as "P0" | "P1" | "P2") || "P1",
      owner: taskOwner?.trim() || '',
      status: (status?.trim() as Task['status']) || 'Not Started',
      eta: eta?.trim() || '',
      completionDate: completionDate?.trim() || '',
      documentLinks: documentLinks?.trim() || '',
      notes: notes?.trim() || ''
    };
    
    if (programMap.has(programName)) {
      programMap.get(programName)!.tasks.push(task);
    } else {
      programMap.set(programName, {
        id: programName,
        name: programName,
        programOwner: programOwner?.trim() || '',
        tasks: [task]
      });
    }
  });
  
  return Array.from(programMap.values());
}
