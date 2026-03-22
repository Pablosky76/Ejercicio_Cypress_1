describe('TodoMVC Tests', () => {

  beforeEach(() => {
    cy.visit('https://todomvc.com/examples/react/dist/')
  })

  // 1. Crear tarea
  it('Crear tarea', () => {
    cy.get('[data-testid="text-input"]')
      .type('Sacar el perro{enter}')

    cy.get('[data-testid="todo-item"]')
      .should('contain', 'Sacar el perro')
  })

  // 2. Marcar tarea como completada
  it('Marcar tarea como completada', () => {
    cy.get('[data-testid="text-input"]')
      .type('Comprar pan{enter}')

    cy.get('[data-testid="todo-item-toggle"]').click()

    cy.get('[data-testid="todo-item"]')
      .should('have.class', 'completed')
  })

  // 3. Desmarcar tarea completada
  it('Desmarcar tarea completada', () => {
    cy.get('[data-testid="text-input"]')
      .type('Estudiar Cypress{enter}')

    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="todo-item-toggle"]').click()

    cy.get('[data-testid="todo-item"]')
      .should('not.have.class', 'completed')
  })

  // 4. Editar tarea
  it('Editar tarea', () => {
  cy.get('[data-testid="text-input"]').type('Tarea vieja{enter}')

  cy.contains('Tarea vieja').dblclick()

  cy.focused()
    .should('be.visible')
    .clear()
    .type('Tarea nueva{enter}')

  cy.get('[data-testid="todo-item"]').should('contain', 'Tarea nueva')
})

  // 5. Borrar tarea
  it('Borrar tarea', () => {
  cy.get('[data-testid="text-input"]').type('Tarea a borrar{enter}')

  cy.get('[data-testid="todo-item"]').trigger('mouseover')
  cy.get('[data-testid="todo-item-button"]').click({ force: true })

  cy.get('[data-testid="todo-item"]').should('not.exist')
})

  // 6. Filtrar tareas
  it('Filtrar tareas', () => {
  cy.get('[data-testid="text-input"]').type('Tarea 1{enter}')
  cy.get('[data-testid="text-input"]').type('Tarea 2{enter}')

  cy.get('[data-testid="todo-item-toggle"]').first().click()

  cy.get('.filters').contains('Completed').click()
  cy.get('[data-testid="todo-item"]').should('have.length', 1)
  cy.get('[data-testid="todo-item"]').should('have.class', 'completed')

  cy.get('.filters').contains('Active').click()
  cy.get('[data-testid="todo-item"]').should('have.length', 1)
  cy.get('[data-testid="todo-item"]').should('not.have.class', 'completed')

  cy.get('.filters').contains('All').click()
  cy.get('[data-testid="todo-item"]').should('have.length', 2)
})
// 7. Crear varias tareas seguidas
it('Crear varias tareas seguidas', () => {
  cy.get('[data-testid="text-input"]').type('Tarea 1{enter}')
  cy.get('[data-testid="text-input"]').type('Tarea 2{enter}')
  cy.get('[data-testid="text-input"]').type('Tarea 3{enter}')

  cy.get('[data-testid="todo-item"]').should('have.length', 3)
  cy.get('[data-testid="todo-item"]').eq(0).should('contain', 'Tarea 1')
  cy.get('[data-testid="todo-item"]').eq(1).should('contain', 'Tarea 2')
  cy.get('[data-testid="todo-item"]').eq(2).should('contain', 'Tarea 3')
})

// 8. No crear tarea vacía
it('No crear tarea vacía', () => {
  cy.get('[data-testid="text-input"]').type('{enter}')

  cy.get('[data-testid="todo-item"]').should('not.exist')
})

// 9. Comprobar contador de tareas activas
it('Comprobar contador de tareas activas', () => {
  cy.get('[data-testid="text-input"]').type('Tarea 1{enter}')
  cy.get('[data-testid="text-input"]').type('Tarea 2{enter}')

  cy.contains('2 items left').should('exist')

  cy.get('[data-testid="todo-item-toggle"]').first().click()

  cy.contains('1 item left').should('exist')
})

// 10. Borrar todas las tareas completadas
it('Borrar todas las tareas completadas', () => {
  cy.get('[data-testid="text-input"]').type('Tarea 1{enter}')
  cy.get('[data-testid="text-input"]').type('Tarea 2{enter}')

  cy.get('[data-testid="todo-item-toggle"]').first().click()
  cy.contains('Clear completed').click()

  cy.get('[data-testid="todo-item"]').should('have.length', 1)
  cy.get('[data-testid="todo-item"]').should('contain', 'Tarea 2')
})

})