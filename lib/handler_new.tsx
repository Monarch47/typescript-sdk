// {filename}
export async function validateInput(options: Options): Promise<string> {{
    try {{
        const response = await fetch(`/api/orders/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
