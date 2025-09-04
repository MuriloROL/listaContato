import {readFile, writeFile} from 'fs/promises';

const dataSource = './data/list.txt';

export const getContacts = async (readFile: any, dataSource: string) => {
   
   
    let list: string [] = [];
    try{
        const data = await readFile(dataSource, 'utf-8');
        list = data.split('\n').filter(Boolean);
        console.log(list);
    } catch(err) {
        console.error('Error reading file:', err);
    }
    
    return list;
}

export const createContact = async (name: string) => {
    let list = await getContacts(dataSource, 'utf-8');

    list.push(name);
    await writeFile(dataSource, list.join('\n'));
}


export const deleteContact = async (name: string) => {
    let list = await getContacts(dataSource, 'utf-8');
    
        list = list.filter(item => item.toLowerCase() !== (name).toLowerCase()    );
    
        await writeFile(dataSource, list.join('\n'));
}