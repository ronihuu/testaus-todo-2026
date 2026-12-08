import { describe, expect, it } from 'vitest';
import {
  createTask,
  saveTasks,
  loadTasks,
  updateTask,
  deleteTask,
  isValidTask,
} from '../public/taskStore.js';

describe('ToDo-sovelluksen testit', () => {
  // määritellään muuttuja now, joka sisältää nykyisen ajan millisekunteina
  //tätä käytetään tehtävien luomisessa ja päivittämisessä, jotta voidaan testata, että createdAt ja updatedAt kentät päivittyvät oikein.
  const now = Date.now();
  it('luo tehtavan', () => {
    //luo tehtävä
    const task = createTask(
      {
        topic: 'Testi',
        description: 'Testi kuvaus',
        status: 'todo',
        priority: 'medium',
      },
      now,
    );
    //varmistaa, että luotu tehtävä vastaa odotettua
    expect(task).toMatchObject({
      id: expect.any(String),
      topic: 'Testi',
      description: 'Testi kuvaus',
      status: 'todo',
      priority: 'medium',
      completed: false,
      createdAt: now,
      updatedAt: now,
    });
  });

  it('paivittaa tehtavan', () => {
    //luodaan olemassa oleva tehtävä
    const existingTask = {
      id: '1',
      topic: 'Testi',
      description: 'Testi kuvaus',
      status: 'todo',
      priority: 'medium',
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    //paivittaa tehtavan
    const updatedTask = updateTask(
      existingTask,
      {
        topic: 'Päivitetty testi',
        description: 'Päivitetty kuvaus',
        status: 'in-progress',
        priority: 'high',
      },
      now + 1000,
    );
    //varmistaa, että paivitetty tehtävä vastaa odotettua
    expect(updatedTask).toMatchObject({
      topic: 'Päivitetty testi',
      description: 'Päivitetty kuvaus',
      status: 'in-progress',
      priority: 'high',
      updatedAt: now + 1000,
    });
  });

  //testaa, että oma funktioni deleteTask poistaa tehtävän oikein

  it('poistaa tehtavan', () => {
    //luodaan testitehtävät
    let tasks = [
      { id: '1', topic: 'Testi 1', completed: false },
      { id: '2', topic: 'Testi 2', completed: true },
    ];
    //poistetaan tehtävä id:llä '1'
    const reducedTasks = deleteTask(tasks, '1');
    //varmistetaan, että tehtävä id:llä '1' on poistettu
    expect(reducedTasks).toHaveLength(1);
    expect(reducedTasks).toMatchObject([
      { id: '2', topic: 'Testi 2', completed: true },
    ]);
  });

  it('varmistaa localStoragen toimivuuden', () => {
    //luodaan testitehtävät
    const tasks = [
      {
        id: '1',
        topic: 'Testi 1',
        priority: 'medium',
        status: 'todo',
        description: 'Testi kuvaus 1',
        completed: false,
        createdAt: 1234567890,
        updatedAt: 1234567890,
      },
      {
        id: '2',
        topic: 'Testi 2',
        priority: 'high',
        status: 'done',
        description: 'Testi kuvaus 2',
        completed: true,
        createdAt: 1234567891,
        updatedAt: 1234567891,
      },
    ];
    //tallenna tehtävät localStorageen
    saveTasks(tasks);
    //lataa tehtävät takaisin localStoragesta
    const loadedTasks = loadTasks();
    //tarkistaa että ladatut tehtävät vastaavat tallennettuja tehtäviä
    expect(loadedTasks).toEqual(tasks);
  });

  it('validoi/hylkaa tyhjalla otsikolla olevan tehtavan', () => {
    // luo tehtävän, jossa otsikko on tyhjä
    const invalidInput = {
      topic: '',
      description: 'Testi kuvaus',
      status: 'todo',
      priority: 'medium',
    };
    //varmistaa että isValidTask palauttaa false, koska otsikko on tyhjä
    expect(isValidTask(invalidInput)).toBe(false);
  });
});
