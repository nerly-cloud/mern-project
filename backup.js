import fs from 'fs';
import path from 'path';
import Item from '../models/item.js';

const BACKUP_DIR = 
    path.join(process.cwd(), 'server', 'backups');
    const MAX_BACKUPS = 5;

    function timestamp() {
        const d=new Date();
        const p= n => String(n).padStart(2,'0');
        return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_$
        {p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
    }

    export async function backupJSON() {
        await fs.promises.mkdir(BACKUP_DIR, {recursive: true});
        const items = await Item.find().lean();
        const file=path.join(BACKUP_DIR, `items_${timestamp()}.json`);
        await fs.promises.writeFile(file, JSON.stringify(items, null, 2));
        //prune old backups
        const files = (await fs.promises.readdir(BACKUP_DIR))
         .filter(f=>f.startsWith('items_') && f.endsWith('.json'))
         .sort()
            .reverse();
            await
            Promise.all(files.slice(MAX_BACKUPS).map(f=>
                fs.promises.unlink(path.join(BACKUP_DIR,f))
            ));
        }
        