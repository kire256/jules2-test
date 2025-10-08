document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('output');
    const input = document.getElementById('input');
    const gameImage = document.getElementById('game-image');

    const gameState = {
        currentRoom: 'bridge',
        inventory: [],
        romance: {
            eva: 0,
            zorp: 0,
        },
        flags: {
            hyperdriveFixed: false,
            playedChessWithEva: false,
            zorpEncountered: false,
        },
        lastCheckpoint: 'bridge',
    };

    const world = {
        rooms: {
            bridge: {
                name: 'The Bridge',
                description: "You are on the bridge of your spaceship, the 'Stardust Drifter'. The view of distant galaxies is breathtaking, but a blaring red alarm reminds you of your current predicament: the hyperdrive is busted. Your co-pilot, Captain Eva, is here, looking worried. Exits lead [north] to the engine room, [south] to the living quarters, and [east] to the cargo bay.",
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Spaceship\\nBridge",
                exits: {
                    north: 'engineRoom',
                    south: 'livingQuarters',
                    east: 'cargoBay',
                },
                items: [],
                characters: ['eva'],
            },
            engineRoom: {
                name: 'Engine Room',
                description: "The engine room is a chaotic mess of sparking wires and hissing pipes. The hyperdrive core is in the center, looking sad and decidedly not hyper. A faint smell of ozone and desperation hangs in the air. A small [maintenance] hatch is set in the floor. The exit is [south] back to the bridge.",
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Engine+Room",
                exits: {
                    south: 'bridge',
                    maintenance: 'maintenanceTunnel'
                },
                items: [
                    { name: 'wrench', description: 'A heavy-duty wrench, perfect for fixing or breaking things.' },
                    { name: 'manual', description: 'A dusty old manual titled "Hyperdrive Repair for Dummies". It has a lot of complex diagrams.' }
                ],
                characters: [],
            },
            maintenanceTunnel: {
                name: 'Maintenance Tunnel',
                description: "It's a cramped and dusty tunnel. You can barely stand up. A single flickering light illuminates a series of conduits and a small, forgotten toolbox. The only way out is back [up] into the engine room.",
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Maintenance\\nTunnel",
                exits: {
                    up: 'engineRoom'
                },
                items: [
                    { name: 'toolbox', description: 'A standard-issue toolbox. It seems to be locked.' },
                    { name: 'keycard', description: 'A small, plastic keycard. It might be useful.' }
                ],
                characters: [],
            },
            livingQuarters: {
                name: 'Living Quarters',
                description: "A small, cozy room with a bunk, a small table, and a holographic chess set. It's a welcome respite from the chaos. An exit leads [north] back to the bridge. Eva's datapad is on the table.",
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Living\\nQuarters",
                exits: {
                    north: 'bridge',
                },
                items: [
                    { name: 'chess set', description: 'A holographic chess set. It seems to be mid-game.' },
                    { name: 'datapad', description: "Eva's personal datapad. It's probably locked." }
                ],
                characters: [],
            },
            cargoBay: {
                name: 'Cargo Bay',
                description: "The cavernous cargo bay is mostly empty, save for a few stray crates. A large docking hatch dominates one wall. Suddenly, a loud clang echoes from the hatch, followed by the hiss of a plasma torch!",
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Cargo+Bay",
                exits: {
                    west: 'bridge',
                },
                items: [],
                characters: [],
                onEnter: function() {
                    if (!gameState.flags.zorpEncountered) {
                        printToOutput("The docking hatch is being cut open from the outside! You hear a triumphant 'Aha!' as a section of the door falls inward, revealing a silhouetted figure.");
                        printToOutput("The figure steps through, a dashing space pirate with a mischievous grin. 'The notorious Zorp, at your service,' he says with a bow. 'I heard a ship in distress. And where there's distress, there's usually treasure.'");
                        world.rooms.cargoBay.characters.push('zorp');
                        gameState.flags.zorpEncountered = true;
                        world.rooms.cargoBay.description = "The cavernous cargo bay is mostly empty, save for a few stray crates. The notorious pirate Zorp is here, looking you over with an amused expression. The docking hatch he just carved open is still smoking.";
                        updateImage(world.characters.zorp.image);
                    }
                }
            },
        },
        characters: {
            eva: {
                name: 'Captain Eva',
                description: 'Your co-pilot and oldest friend. She is sharp, resourceful, and currently very stressed about the hyperdrive.',
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Captain+Eva",
                dialogue: {
                    default: "We need to get the hyperdrive working, or we're just cosmic dust.",
                    flirt: "Is that a twinkle in your eye, or just a reflection of the emergency lights? Either way, I like it.",
                    annoyed: "Focus! We have bigger problems than your charm right now.",
                    impressed: "Hey, not bad. You might actually get us out of this mess."
                }
            },
            zorp: {
                name: 'Zorp',
                description: 'A notorious space pirate with a devilish grin and a surprising love for poetry. He seems to have a soft spot for... you?',
                image: "https://placehold.co/400x400/000000/00FF00/png?text=Zorp\\nthe+Pirate",
                dialogue: {
                    default: "Well, well. What have we here? A ship in distress? I'm here to help... for a price.",
                    flirt: "Forget this rust bucket. Come with me, and we'll write sonnets across the stars.",
                    annoyed: "Don't test my patience. My blaster has a much shorter fuse than I do.",
                    intrigued: "You're more resourceful than you look. I'm starting to like you."
                }
            }
        }
    };

    function printToOutput(text) {
        const p = document.createElement('p');
        p.textContent = text;
        output.appendChild(p);
        output.scrollTop = output.scrollHeight; // Auto-scroll
    }

    function updateImage(url) {
        if (url) {
            gameImage.src = url;
            gameImage.style.display = 'block';
        } else {
            gameImage.src = '';
            gameImage.style.display = 'none';
        }
    }

    function handleCommand(command) {
        printToOutput(`> ${command}`);
        const parts = command.toLowerCase().split(' ');
        const action = parts[0];
        const target = parts.slice(1).join(' ');

        // Basic command handling will be expanded here
        switch (action) {
            case 'look':
            case 'l':
                look();
                break;
            case 'go':
            case 'n':
            case 's':
            case 'e':
            case 'w':
            case 'up':
                go(action === 'go' ? target : action);
                break;
            case 'examine':
            case 'x':
                examine(target);
                break;
            case 'take':
            case 'get':
                take(target);
                break;
            case 'use':
                use(target);
                break;
            case 'talk':
                talk(target);
                break;
            case 'inventory':
            case 'i':
                showInventory();
                break;
            default:
                printToOutput("Unknown command. Try 'look' (l), 'go [direction]' (n,s,e,w), 'examine [item]' (x), 'use [item]', 'take' (get), or 'inventory' (i).");
        }
    }

    function look() {
        const room = world.rooms[gameState.currentRoom];

        if (room.characters.length > 0) {
            updateImage(world.characters[room.characters[0]].image);
        } else {
            updateImage(room.image);
        }

        printToOutput(room.description);

        if (room.items.length > 0) {
            printToOutput("You see: " + room.items.map(item => item.name).join(', '));
        }
        if (room.characters.length > 0) {
            printToOutput("You see: " + room.characters.map(char => world.characters[char].name).join(', '));
        }
    }

    function go(direction) {
        const room = world.rooms[gameState.currentRoom];
        const longDirection = { n: 'north', s: 'south', e: 'east', w: 'west', up: 'up' }[direction] || direction;

        if (room.exits[longDirection]) {
            gameState.currentRoom = room.exits[longDirection];
            const newRoom = world.rooms[gameState.currentRoom];

            // Update checkpoint if the room is safe
            if (newRoom.name === 'The Bridge' || newRoom.name === 'Living Quarters') {
                gameState.lastCheckpoint = gameState.currentRoom;
            }

            if (newRoom.onEnter) {
                newRoom.onEnter();
            }
            look();
        } else {
            printToOutput("You can't go that way.");
        }
    }

    function examine(target) {
        const room = world.rooms[gameState.currentRoom];
        const itemInRoom = room.items.find(item => item.name === target);
        const itemInInventory = gameState.inventory.find(item => item.name === target);
        const characterInRoom = room.characters.find(char => char === target);

        if (itemInRoom) {
            printToOutput(itemInRoom.description);
        } else if (itemInInventory) {
            printToOutput(itemInInventory.description);
        } else if (characterInRoom) {
            const character = world.characters[characterInRoom];
            updateImage(character.image);
            printToOutput(character.description);
        } else {
            printToOutput(`You don't see any "${target}" here.`);
        }
    }

    function take(target) {
        const room = world.rooms[gameState.currentRoom];
        const itemIndex = room.items.findIndex(item => item.name === target);

        if (itemIndex !== -1) {
            // For now, all items are takeable. We can add a flag later if needed.
            const item = room.items.splice(itemIndex, 1)[0];
            gameState.inventory.push(item);
            printToOutput(`You take the ${target}.`);
        } else {
            printToOutput(`There is no "${target}" to take.`);
        }
    }

    function use(target) {
        const parts = target.split(' on ');
        const itemToUse = parts[0];
        const onWhat = parts[1];

        const hasItem = gameState.inventory.find(item => item.name === itemToUse);
        const room = world.rooms[gameState.currentRoom];

        if (itemToUse === 'chess set' && room.name === 'Living Quarters') {
            if (gameState.flags.playedChessWithEva) {
                printToOutput("You've already played chess. Eva seems to be focused on the repairs now.");
                return;
            }
            printToOutput("You sit down at the holographic chess set. It's a complex game, and it looks like it's Eva's move.");
            printToOutput("Eva walks in from the bridge, a rare smile on her face. 'Fancy a game?' she asks. 'It might help us think.'");
            printToOutput("You play for a while. The logical challenge is a good distraction. You feel a bit closer to Eva.");
            gameState.romance.eva++;
            gameState.flags.playedChessWithEva = true;
            updateImage(world.characters.eva.image);
            printToOutput("(Your relationship with Eva has improved.)");
            return;
        }

        if (!hasItem) {
            printToOutput(`You don't have a ${itemToUse}.`);
            return;
        }

        if (itemToUse === 'keycard' && onWhat === 'toolbox' && room.name === 'Maintenance Tunnel') {
            printToOutput("You swipe the keycard. The toolbox clicks open!");
            room.items.push({ name: 'wire cutters', description: 'A pair of sharp wire cutters.'});
            room.items.push({ name: 'soldering iron', description: 'A small, portable soldering iron.'});
            const toolboxIndex = room.items.findIndex(item => item.name === 'toolbox');
            if(toolboxIndex > -1) room.items.splice(toolboxIndex, 1);
            return;
        }

        if (itemToUse === 'wrench' && onWhat === 'hyperdrive' && room.name === 'Engine Room') {
            printToOutput("You bang the wrench on the hyperdrive console. A few sparks fly, but nothing happens. It seems to need a more delicate touch.");
            return;
        }

        if (itemToUse === 'wire cutters' && onWhat === 'hyperdrive' && room.name === 'Engine Room') {
            printToOutput("You snip some of the frayed wires on the hyperdrive. It looks a little cleaner, but it's still not working.");
            return;
        }

        if (itemToUse === 'soldering iron' && onWhat === 'hyperdrive' && room.name === 'Engine Room') {
            if (gameState.inventory.find(item => item.name === 'wire cutters')) {
                printToOutput("After cleaning up the wires with the cutters, you carefully solder the connections back together. The hyperdrive hums to life with a steady, reassuring glow! The alarm cuts off.");
                printToOutput("'You did it!' Eva yells from the bridge. 'I'm routing power back to the main systems!'");
                gameState.flags.hyperdriveFixed = true;
                endGame();
            } else {
                printToOutput("You need to clean up the frayed wires before you can solder them. A pair of wire cutters would be useful.");
            }
            return;
        }

        if (itemToUse === 'wrench' && onWhat === 'zorp' && room.name === 'Cargo Bay' && room.characters.includes('zorp')) {
            printToOutput("You brandish the wrench threateningly. Zorp just raises an eyebrow.");
            printToOutput("'Bold, but foolish,' he says, and his blaster is in his hand in a flash. You don't even see it coming.");
            updateImage(world.characters.zorp.image);
            respawn();
            return;
        }

        printToOutput(`You can't use the ${itemToUse} on the ${onWhat || 'anything here'}.`);
    }

    function talk(target) {
        const room = world.rooms[gameState.currentRoom];
        const characterInRoom = room.characters.find(char => char === target.toLowerCase());

        if (!characterInRoom) {
            printToOutput(`There is no one named "${target}" to talk to here.`);
            return;
        }

        const character = world.characters[characterInRoom];
        updateImage(character.image);
        printToOutput(`You talk to ${character.name}.`);

        // Character specific dialogue
        if (character.name === 'Captain Eva') {
            if (gameState.flags.zorpEncountered) {
                printToOutput("'A pirate! On my ship! We need to get rid of him. And fix the hyperdrive. I'm starting to get a headache.'");
            } else {
                printToOutput(character.dialogue.default);
            }
        } else if (character.name === 'Zorp') {
            printToOutput("'I could help you fix this ship,' Zorp says, polishing his blaster. 'But I'm more interested in what you have to offer. A partnership, perhaps?'");
            printToOutput("He winks at you. 'We could be great together.'");
            gameState.romance.zorp++;
            printToOutput("(Your relationship with Zorp has... changed.)");
        } else {
             printToOutput(`"${character.dialogue.default}"`);
        }
    }

    function showInventory() {
        if (gameState.inventory.length === 0) {
            printToOutput("You are not carrying anything.");
        } else {
            printToOutput("You are carrying: " + gameState.inventory.map(item => item.name).join(', '));
        }
    }

    function startGame() {
        printToOutput("=== Cosmic Love Triangle ===");
        printToOutput("A text adventure of romance, rivalry, and ridiculously broken spaceships.");
        printToOutput("");
        look();
    }

    function endGame() {
        printToOutput("\n*** THE END ***");
        printToOutput("With the hyperdrive fixed, you're finally able to jump to the nearest starbase.");

        if (gameState.romance.eva > gameState.romance.zorp) {
            printToOutput("You and Eva share a look of relief and something more. The crisis has brought you closer together. Your future is as bright as the stars.");
        } else if (gameState.romance.zorp > gameState.romance.eva) {
            printToOutput("Zorp gives you a charming, roguish smile. 'I knew you had it in you,' he says. 'Now, about that partnership...' You have a feeling your life is about to get a lot more exciting.");
        } else {
            printToOutput("You managed to fix the ship and keep things professional. You, Eva, and Zorp part ways as... colleagues. For now.");
        }

        input.disabled = true;
        printToOutput("\nThanks for playing! Refresh to start over.");
    }

    function respawn() {
        printToOutput("\n...you black out. A moment later, you wake up with a gasp, finding yourself back on the bridge. Eva is looking over you, concerned.");
        printToOutput("'Whoa, you zoned out for a second there,' she says. 'You okay?'");
        gameState.currentRoom = gameState.lastCheckpoint;
        look();
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim();
            if (command) {
                handleCommand(command);
            }
            input.value = '';
        }
    });

    startGame();
});