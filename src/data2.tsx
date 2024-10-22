// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: Date;
}}

export const validateInput = (config: ApiResponse): string => {{
    console.log(`Processing: ${{config.name}}`);
    return true;
}};
