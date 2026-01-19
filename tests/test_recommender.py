from backend.app.services.recommender import dynamic_learning_path

def test_dynamic():
    items = dynamic_learning_path({'python':0.3},{'react':0.8,'typescript':0.4})
    assert items and items[0].type=='microproject'
