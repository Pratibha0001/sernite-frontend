import test from 'node:test'
import assert from 'node:assert/strict'
import { webcrypto } from 'node:crypto'
import { read, save, add, storageProblem } from '../src/api.js'
import { createRecoveryCode, resetPassword, hashSecret } from '../src/auth.js'
if (!globalThis.crypto) Object.defineProperty(globalThis,'crypto',{value:webcrypto})
const memory = new Map()
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
  getItem: key => memory.get(key) ?? null,
  setItem: (key,value) => memory.set(key,value)
}})
test('saved enquiries append without replacing prior entries', async () => {
  memory.clear()
  await add('contacts',{email:'demo@example.test'})
  await add('contacts',{email:'demo2@example.test'})
  const data=read('contacts')
  assert.equal(data.length,2)
  assert.notEqual(data[0].id,data[1].id)
  assert.equal(data[0].status,'New')
})
test('corrupted storage is reported and not overwritten', () => {
  memory.clear()
  memory.set('contacts','{invalid')
  assert.equal(storageProblem(),true)
  assert.throws(()=>save('contacts',[]))
  assert.equal(memory.get('contacts'),'{invalid')
})
test('recovery requires current password and valid one-time code', async () => {
  memory.clear()
  save('users',[{email:'demo@example.test',pass:await hashSecret('oldpass123')}])
  await assert.rejects(createRecoveryCode('demo@example.test','badpassword'))
  const code = await createRecoveryCode('demo@example.test','oldpass123')
  assert.notEqual(read('users')[0].recoveryHash,code)
  const data={email:'demo@example.test',code,password:'newpass123',confirm:'newpass123'}
  await assert.rejects(resetPassword({...data,code:'wrong'}))
  await assert.rejects(resetPassword({...data,confirm:'different'}))
  await resetPassword(data)
  assert.equal(read('users')[0].pass,await hashSecret('newpass123'))
  assert.equal(read('users')[0].recoveryHash,undefined)
  await assert.rejects(resetPassword(data))
})
