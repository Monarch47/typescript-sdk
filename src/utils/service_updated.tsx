// {filename}
export async function transformResponse(options: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/products/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
