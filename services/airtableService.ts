
import { Lead } from "../types";

const AIRTABLE_BASE_ID = 'appj7ICikrX56RQCA';
const AIRTABLE_TABLE_NAME = 'Leads'; // Assuming the table name is 'Leads'
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY || ''; 

export const saveLeadToAirtable = async (lead: Lead): Promise<string | undefined> => {
  if (!AIRTABLE_API_KEY) {
    console.warn('Airtable API Key not found. Syncing disabled.');
    return undefined;
  }

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`;
  
  const fields = {
    "Business Name": lead.businessName,
    "Contact Name": lead.contactName,
    "Email": lead.email,
    "Phone": lead.phone,
    "Industry": lead.industry,
    "Location": lead.location,
    "Status": lead.status,
    "Date Added": lead.dateAdded,
    "Demo URL": lead.id ? `https://demo-${lead.id}.netlify.app` : "",
    "Industry Category": lead.industry
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Airtable Error:', error);
      return undefined;
    }

    const data = await response.json();
    return data.id;
  } catch (err) {
    console.error('Failed to save to Airtable:', err);
    return undefined;
  }
};

export const updateLeadInAirtable = async (lead: Lead): Promise<boolean> => {
  if (!AIRTABLE_API_KEY || !lead.airtableId) return false;

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}/${lead.airtableId}`;
  
  const fields = {
    "Status": lead.status,
    "Demo URL": lead.generatedHtml ? `https://demo-${lead.id}.netlify.app` : ""
  };

  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields })
    });

    return response.ok;
  } catch (err) {
    console.error('Failed to update Airtable:', err);
    return false;
  }
};
